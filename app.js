(() => {
  "use strict";

  const DATA = window.PROJECT_DATA;
  const app = document.getElementById("app");
  const modal = document.getElementById("source-modal");
  const modalContent = document.getElementById("modal-content");
  const toast = document.getElementById("toast");
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (!DATA || !app) {
    document.body.innerHTML = "<p>Nie udało się wczytać danych aplikacji.</p>";
    return;
  }

  const project = DATA.projects[0];
  const sourceMap = new Map(DATA.sources.map((source) => [source.id, source]));
  const validTabs = [
    "summary",
    "timeline",
    "milestones",
    "responsibility",
    "questions",
    "risks",
    "claims",
    "sources",
    "history"
  ];

  const state = {
    confirmedOnly: false,
    projectView: "cards",
    projectFilters: {
      search: "",
      status: "all",
      institution: "all",
      area: "all",
      year: "all",
      credibility: "all",
      sort: "delay"
    },
    timelineFilters: {
      type: "all",
      credibility: "all"
    },
    questionFilters: {
      status: "all",
      institution: "all"
    },
    pendingScroll: null,
    lastModalTrigger: null
  };

  const tabLabels = {
    summary: "Podsumowanie",
    timeline: "Oś czasu",
    milestones: "Kamienie milowe",
    responsibility: "Odpowiedzialność",
    questions: "Pytania i odpowiedzi",
    risks: "Przeszkody i ryzyka",
    claims: "Twierdzenia i dowody",
    sources: "Dokumenty źródłowe",
    history: "Historia zmian"
  };

  const searchIndex = buildSearchIndex();

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalize(value) {
    return String(value ?? "")
      .toLocaleLowerCase("pl")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function parseLocalDate(value) {
    if (!value) return null;
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day, 12, 0, 0);
  }

  function formatDate(value, fallback = "do uzupełnienia") {
    const date = parseLocalDate(value);
    if (!date || Number.isNaN(date.getTime())) return fallback;
    return new Intl.DateTimeFormat("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(date);
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat("pl-PL", {
      style: "currency",
      currency: "PLN",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }

  function daysBetween(startValue, endValue) {
    const start = typeof startValue === "string" ? parseLocalDate(startValue) : startValue;
    const end = typeof endValue === "string" ? parseLocalDate(endValue) : endValue;
    if (!start || !end) return 0;
    return Math.round((end.getTime() - start.getTime()) / 86400000);
  }

  function addMonthsClamped(date, monthsToAdd) {
    const targetMonth = date.getMonth() + monthsToAdd;
    const firstOfTarget = new Date(date.getFullYear(), targetMonth, 1, 12, 0, 0);
    const lastDay = new Date(firstOfTarget.getFullYear(), firstOfTarget.getMonth() + 1, 0, 12, 0, 0).getDate();
    return new Date(
      firstOfTarget.getFullYear(),
      firstOfTarget.getMonth(),
      Math.min(date.getDate(), lastDay),
      12, 0, 0
    );
  }

  function calendarDuration(startValue, endValue) {
    const start = typeof startValue === "string" ? parseLocalDate(startValue) : startValue;
    const end = typeof endValue === "string" ? parseLocalDate(endValue) : endValue;
    if (!start || !end) return null;

    let from = new Date(start.getTime());
    let to = new Date(end.getTime());
    if (from > to) [from, to] = [to, from];

    let totalMonths = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    let cursor = addMonthsClamped(from, totalMonths);
    if (cursor > to) {
      totalMonths -= 1;
      cursor = addMonthsClamped(from, totalMonths);
    }

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const days = Math.max(0, daysBetween(cursor, to));
    return { years, months, days };
  }

  function polishPlural(value, forms) {
    if (value === 1) return forms[0];
    const mod10 = value % 10;
    const mod100 = value % 100;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return forms[1];
    return forms[2];
  }

  function formatCalendarDuration(parts) {
    if (!parts) return "brak danych";
    const values = [];
    if (parts.years) values.push(`${parts.years} ${polishPlural(parts.years, ["rok", "lata", "lat"])}`);
    if (parts.months) values.push(`${parts.months} ${polishPlural(parts.months, ["miesiąc", "miesiące", "miesięcy"])}`);
    if (parts.days || !values.length) values.push(`${parts.days} ${polishPlural(parts.days, ["dzień", "dni", "dni"])}`);
    return values.join(", ");
  }

  function deadlineState(item) {
    const deadline = item?.deadline?.date;
    const target = parseLocalDate(deadline);
    if (!target) {
      return {
        kind: "unknown",
        label: "Termin",
        value: "brak wyznaczonego terminu",
        note: "Brak potwierdzonego bieżącego deadline'u",
        className: "deadline--unknown"
      };
    }

    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const deltaDays = daysBetween(today, target);

    if (deltaDays === 0) {
      return {
        kind: "today",
        label: "Termin przypada dziś",
        value: "dzisiaj",
        note: `Aktualny termin: ${formatDate(deadline)}`,
        className: "deadline--today"
      };
    }

    const future = deltaDays > 0;
    const parts = calendarDuration(future ? today : target, future ? target : today);
    return {
      kind: future ? "future" : "overdue",
      label: future ? "Do terminu" : "Po terminie",
      value: formatCalendarDuration(parts),
      note: `Aktualny termin: ${formatDate(deadline)}`,
      className: future ? "deadline--future" : "deadline--overdue"
    };
  }

  function deadlineChangeInfo(item) {
    const tracking = item?.deadline?.changeTracking;
    if (!tracking || tracking.status !== "verified") {
      return {
        value: "nie ustalono",
        note: "Brak pełnej, potwierdzonej historii zmian terminu"
      };
    }
    const count = Array.isArray(tracking.changes) ? tracking.changes.length : 0;
    return {
      value: `${count}×`,
      note: count === 0 ? "Brak potwierdzonych zmian terminu" : `Potwierdzone zmiany terminu: ${count}`
    };
  }

  function referenceSpan(reference, item) {
    if (!reference?.date || !item?.deadline?.date) return null;
    return formatCalendarDuration(calendarDuration(reference.date, item.deadline.date));
  }

  function overdueDays(item) {
    const state = deadlineState(item);
    if (state.kind !== "overdue") return 0;
    return Math.abs(daysBetween(item.deadline.date, new Date()));
  }

  function badge(key, short = false) {
    const item = DATA.badges[key] || DATA.badges.noData;
    return `<span class="badge ${escapeHtml(item.className)}">${escapeHtml(short ? item.shortLabel : item.label)}</span>`;
  }

  function sourceTypeLabel(type) {
    return DATA.sourceTypes[type] || type;
  }

  function isConfirmed(item) {
    return item && (item.credibility === "official" || item.credibility === "independent") && !item.simulation;
  }

  function sourceButtons(sourceIds = []) {
    if (!sourceIds.length) return badge("noData");
    return `<div class="source-links">${sourceIds
      .map((id) => {
        const source = sourceMap.get(id);
        if (!source) return "";
        return `<button class="source-button" type="button" data-source-id="${escapeHtml(id)}" aria-label="Pokaż źródło ${escapeHtml(id)}: ${escapeHtml(source.title)}">${escapeHtml(id)} · ${escapeHtml(source.publisher)}</button>`;
      })
      .join("")}</div>`;
  }

  function projectRoute(tab = "summary") {
    return `#/project/${project.slug}?tab=${tab}`;
  }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    const [pathPart, queryPart = ""] = raw.split("?");
    const path = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
    const query = new URLSearchParams(queryPart);
    return { path, query };
  }

  function setActiveNav(path) {
    document.querySelectorAll("[data-nav]").forEach((link) => link.removeAttribute("aria-current"));
    let key = "home";
    if (path.startsWith("/projects") || path.startsWith("/project/")) key = "projects";
    if (path.startsWith("/methodology")) key = "methodology";
    if (path.startsWith("/about")) key = "about";
    document.querySelector(`[data-nav="${key}"]`)?.setAttribute("aria-current", "page");
  }

  function render() {
    const route = parseRoute();
    setActiveNav(route.path);
    closeMobileMenu();

    if (route.path === "/" || route.path === "") {
      app.innerHTML = renderHome();
      document.title = `${DATA.meta.productName} — ${DATA.meta.tagline}`;
    } else if (route.path === "/projects") {
      app.innerHTML = renderProjects();
      document.title = `Projekty — ${DATA.meta.productName}`;
    } else if (route.path === `/project/${project.slug}`) {
      const requestedTab = route.query.get("tab") || "summary";
      const activeTab = validTabs.includes(requestedTab) ? requestedTab : "summary";
      app.innerHTML = renderProject(activeTab);
      document.title = `${project.acronym}: ${tabLabels[activeTab]} — ${DATA.meta.productName}`;
    } else if (route.path === "/methodology") {
      app.innerHTML = renderMethodology();
      document.title = `Metodologia — ${DATA.meta.productName}`;
    } else if (route.path === "/about") {
      app.innerHTML = renderAbout();
      document.title = `O projekcie — ${DATA.meta.productName}`;
    } else {
      app.innerHTML = renderNotFound();
      document.title = `Nie znaleziono strony — ${DATA.meta.productName}`;
    }

    if (state.pendingScroll) {
      const targetId = state.pendingScroll;
      state.pendingScroll = null;
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    } else if (!route.path.startsWith(`/project/${project.slug}`) || route.query.get("tab") === "summary") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function renderHome() {
    return `
      <section class="hero">
        <div class="page-shell hero-inner">
          <div>
            <p class="eyebrow">Publiczny issue tracker projektów państwowych</p>
            <h1>Zobacz, co obiecano, kto odpowiada za etap i na jakich dokumentach opierają się ustalenia.</h1>
            <p class="hero-lead">Rejestr porządkuje terminy, role instytucji, decyzje, przeszkody, pytania do urzędów oraz dowody. Nie jest portalem newsowym i nie ustala winy prawnej.</p>
            ${renderSearch("home-search")}
          </div>
          <aside class="hero-note" aria-label="Jak czytać dane">
            <strong>Najpierw źródło, potem ocena</strong>
            <p>Każde twierdzenie ma oznaczenie wiarygodności. Dane wymyślone dla demonstracji są stale oznaczone na fioletowo.</p>
            <a class="btn btn--secondary btn--small" href="#/methodology">Przeczytaj metodologię</a>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="page-shell">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Stan demonstracji</p>
              <h2>Rejestr w liczbach</h2>
              <p>Statystyki dotyczą wyłącznie tego proof of concept.</p>
            </div>
            ${badge("simulation")}
          </div>
          <div class="grid-4">
            <div class="stat-card"><strong>1</strong><span>monitorowany projekt</span></div>
            <div class="stat-card"><strong>3</strong><span>główne odpowiedzialne instytucje</span></div>
            <div class="stat-card"><strong>12</strong><span>wydarzeń na osi czasu</span></div>
            <div class="stat-card"><strong>6</strong><span>pytań kontrolnych — dane symulowane</span></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="page-shell">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Priorytet monitoringu</p>
              <h2>Projekty wymagające uwagi</h2>
              <p>Projekt z potwierdzonym opóźnieniem względem terminu wdrożenia wymogów unijnych.</p>
            </div>
            <a class="btn btn--secondary" href="#/projects">Zobacz listę projektów</a>
          </div>
          ${renderProjectCard(project)}
        </div>
      </section>

      <section class="section">
        <div class="page-shell">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Oznaczenia danych</p>
              <h2>Legenda wiarygodności</h2>
            </div>
          </div>
          ${renderLegend()}
        </div>
      </section>
    `;
  }

  function renderSearch(id) {
    return `
      <div class="search-wrap" data-search-wrap>
        <label class="tiny" for="${escapeHtml(id)}">Wyszukiwarka rejestru</label>
        <input class="search-input" id="${escapeHtml(id)}" type="search" autocomplete="off" data-global-search placeholder="Szukaj projektu, instytucji, osoby, dokumentu…" aria-controls="${escapeHtml(id)}-results" aria-expanded="false">
        <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.7-4.7m2.2-5.3a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <div class="search-results" id="${escapeHtml(id)}-results" role="listbox" data-search-results hidden></div>
      </div>
    `;
  }

  function renderProjectCard(item) {
    const deadline = deadlineState(item);
    const changes = deadlineChangeInfo(item);
    return `
      <article class="card project-card">
        <div class="project-card-content project-card-content--compact">
          <div>
            <div class="cluster">
              <span class="status-chip">${escapeHtml(item.status)}</span>
              <span class="registry-id">${escapeHtml(item.id)}</span>
            </div>
            <h3><a href="${projectRoute("summary")}">${escapeHtml(item.title)}</a></h3>
            <p class="muted small">${escapeHtml(item.area.join(" · "))}</p>
            ${item.statusContext ? `<p class="status-context">${escapeHtml(item.statusContext)}</p>` : ""}
            <div class="cluster" style="margin-top: 16px">
              <a class="btn btn--primary" href="${projectRoute("summary")}">Otwórz projekt</a>
            </div>
          </div>
          <dl class="project-facts" aria-label="Najważniejsze parametry projektu">
            <div><dt>Aktualny termin</dt><dd>${formatDate(item.deadline?.date)}</dd></div>
            <div class="${escapeHtml(deadline.className)}"><dt>${escapeHtml(deadline.label)}</dt><dd>${escapeHtml(deadline.value)}</dd></div>
            <div><dt>Instytucja prowadząca</dt><dd>${escapeHtml(item.leadInstitution || item.beneficiary)}</dd></div>
            <div><dt>Zmiany terminu</dt><dd>${escapeHtml(changes.value)}</dd><small>${escapeHtml(changes.note)}</small></div>
          </dl>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    const filtered = getFilteredProjects();
    return `
      <section class="page">
        <div class="page-shell">
          <div class="page-header">
            <div>
              <p class="eyebrow">Katalog skalowalny do setek projektów</p>
              <h1>Projekty publiczne</h1>
              <p>W PoC znajduje się jeden projekt. Filtry, sortowanie oraz widok tabeli pokazują docelowy sposób pracy z większym rejestrem.</p>
            </div>
          </div>

          <div class="filter-panel">
            <div class="filter-grid">
              <div class="field">
                <label for="project-search">Szukaj</label>
                <input class="input" id="project-search" data-project-filter="search" value="${escapeHtml(state.projectFilters.search)}" placeholder="Nazwa, ID, instytucja…">
              </div>
              ${renderSelectField("Status", "status", [
                ["all", "Wszystkie"],
                ["delayed-active", "Opóźniony / w realizacji"]
              ], state.projectFilters.status)}
              ${renderSelectField("Instytucja", "institution", [
                ["all", "Wszystkie"],
                ["Urząd Komunikacji Elektronicznej", "UKE"],
                ["Ministerstwo Cyfryzacji", "Ministerstwo Cyfryzacji"]
              ], state.projectFilters.institution)}
              ${renderSelectField("Obszar", "area", [
                ["all", "Wszystkie"],
                ["bezpieczeństwo publiczne", "Bezpieczeństwo publiczne"],
                ["cyfryzacja", "Cyfryzacja"],
                ["numer alarmowy 112", "Numer alarmowy 112"]
              ], state.projectFilters.area)}
              ${renderSelectField("Rok zakończenia", "year", [
                ["all", "Wszystkie"],
                ["2027", "2027"]
              ], state.projectFilters.year)}
              ${renderSelectField("Wiarygodność", "credibility", [
                ["all", "Wszystkie"],
                ["official", "Źródła oficjalne"]
              ], state.projectFilters.credibility)}
            </div>
            <div class="toolbar">
              <div class="field" style="min-width: 240px">
                <label for="project-sort">Sortowanie</label>
                <select class="select" id="project-sort" data-project-filter="sort">
                  ${option("delay", "Najdłuższe opóźnienie", state.projectFilters.sort)}
                  ${option("updated", "Ostatnia aktualizacja", state.projectFilters.sort)}
                  ${option("budget", "Największy budżet", state.projectFilters.sort)}
                </select>
              </div>
              <div class="view-switch" aria-label="Sposób prezentacji projektów">
                <button type="button" data-project-view="cards" aria-pressed="${state.projectView === "cards"}">Karty</button>
                <button type="button" data-project-view="table" aria-pressed="${state.projectView === "table"}">Tabela</button>
              </div>
            </div>
          </div>

          <div class="content-toolbar">
            <p class="muted"><strong id="project-result-count">${filtered.length}</strong> wynik</p>
            ${badge("simulation")}
          </div>
          <div id="project-results">
            ${renderProjectResults(filtered)}
          </div>
        </div>
      </section>
    `;
  }

  function renderSelectField(label, key, values, selected) {
    return `
      <div class="field">
        <label for="project-filter-${escapeHtml(key)}">${escapeHtml(label)}</label>
        <select class="select" id="project-filter-${escapeHtml(key)}" data-project-filter="${escapeHtml(key)}">
          ${values.map(([value, text]) => option(value, text, selected)).join("")}
        </select>
      </div>
    `;
  }

  function option(value, text, selected) {
    return `<option value="${escapeHtml(value)}"${value === selected ? " selected" : ""}>${escapeHtml(text)}</option>`;
  }

  function getFilteredProjects() {
    const filters = state.projectFilters;
    const query = normalize(filters.search);
    const items = DATA.projects.filter((item) => {
      const haystack = normalize([
        item.id,
        item.title,
        item.fullName,
        item.leadInstitution,
        item.beneficiary,
        item.partner,
        item.area.join(" ")
      ].join(" "));
      return (!query || haystack.includes(query))
        && (filters.status === "all" || item.statusKey === filters.status)
        && (filters.institution === "all" || item.leadInstitution === filters.institution || item.beneficiary === filters.institution || item.partner === filters.institution)
        && (filters.area === "all" || item.area.includes(filters.area))
        && (filters.year === "all" || (item.deadline?.date || "").startsWith(filters.year))
        && (filters.credibility === "all" || item.credibility === filters.credibility);
    });

    return items.sort((a, b) => {
      if (filters.sort === "budget") return (b.budgetTotal || 0) - (a.budgetTotal || 0);
      if (filters.sort === "updated") return b.lastUpdated.localeCompare(a.lastUpdated);
      return overdueDays(b) - overdueDays(a);
    });
  }

  function renderProjectResults(items) {
    if (!items.length) return `<div class="empty-state"><h2>Brak projektów</h2><p>Zmień filtry lub wyszukiwaną frazę.</p></div>`;
    if (state.projectView === "table") {
      return `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Projekt</th><th>Status</th><th>Aktualny termin</th><th>Do / po terminie</th><th>Zmiany terminu</th><th>Instytucja</th><th>Aktualizacja</th></tr></thead>
            <tbody>
              ${items.map((item) => {
                const deadline = deadlineState(item);
                const changes = deadlineChangeInfo(item);
                return `
                <tr>
                  <td><strong><a href="${projectRoute("summary")}">${escapeHtml(item.title)}</a></strong><br><span class="muted small">${escapeHtml(item.id)}</span></td>
                  <td><span class="status-chip">${escapeHtml(item.status)}</span></td>
                  <td>${formatDate(item.deadline?.date)}</td>
                  <td><span class="deadline-inline ${escapeHtml(deadline.className)}"><strong>${escapeHtml(deadline.value)}</strong></span></td>
                  <td>${escapeHtml(changes.value)}</td>
                  <td>${escapeHtml(item.leadInstitution || item.beneficiary)}</td>
                  <td>${formatDate(item.lastUpdated)}</td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
    return `<div class="stack">${items.map(renderProjectCard).join("")}</div>`;
  }

  function renderProject(activeTab) {
    const deadline = deadlineState(project);
    const changes = deadlineChangeInfo(project);
    return `
      <section class="project-hero">
        <div class="page-shell">
          <nav class="breadcrumbs" aria-label="Okruszki">
            <a href="#/">Start</a><span>›</span><a href="#/projects">Projekty</a><span>›</span><span>${escapeHtml(project.acronym || project.title)}</span>
          </nav>
          <div class="project-title-row">
            <div>
              <div class="cluster">
                <span class="status-chip">${escapeHtml(project.status)}</span>
                <span class="registry-id">${escapeHtml(project.id)}</span>
                <span class="small muted">Stan danych: ${formatDate(project.lastUpdated)}</span>
              </div>
              <h1>${escapeHtml(project.title)}</h1>
              <p class="project-full-name">${escapeHtml(project.fullName)}</p>
            </div>
            <div class="action-bar">
              <button class="btn btn--secondary" type="button" data-copy-section>Skopiuj link do sekcji</button>
              <button class="btn btn--primary" type="button" data-print>Eksportuj kartę do druku</button>
            </div>
          </div>

          <div class="metric-grid metric-grid--core">
            ${metric(project.deadline?.label || "Aktualny termin", formatDate(project.deadline?.date), project.deadline?.basis || "Bieżący deadline projektu", project.deadline?.credibility || "noData")}
            ${metric(deadline.label, deadline.value, `${deadline.note}. Zielony oznacza wyłącznie, że bieżący termin jeszcze nie minął.`, project.deadline?.credibility || "noData", deadline.className)}
            ${metric("Zmiany terminu", changes.value, changes.note, project.deadline?.changeTracking?.status === "verified" ? "official" : "noData")}
            ${metric("Instytucja prowadząca", project.leadInstitution || project.beneficiary, "Główna instytucja prowadząca sprawę", "official")}
            ${project.budgetTotal != null ? metric("Budżet projektu", formatCurrency(project.budgetTotal), "Pokazywany tylko, gdy dane są dostępne", "official") : ""}
            ${metric("Ostatnia aktualizacja", formatDate(project.lastUpdated), "Stan danych w rejestrze", "official")}
          </div>

          ${renderReferenceDates(project)}

          <div class="progress-panel">
            <div class="progress-copy">
              <div class="cluster"><strong>Kompletność informacji: ${project.simulatedCompleteness}%</strong>${badge("simulation")}</div>
              <p>Wartość służy wyłącznie do demonstracji interfejsu. Nie opisuje rzeczywistego postępu ani kompletności dokumentacji.</p>
            </div>
            <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${project.simulatedCompleteness}" aria-label="Symulowana kompletność informacji">
              <div class="progress-track"><div class="progress-value" style="width:${project.simulatedCompleteness}%"></div></div>
              <span class="progress-number">${project.simulatedCompleteness}% — symulacja</span>
            </div>
          </div>
        </div>
      </section>

      <div class="project-tabs-wrap">
        <div class="page-shell">
          <div class="project-tabs" role="tablist" aria-label="Sekcje projektu">
            ${validTabs.map((tab) => `
              <button class="project-tab" type="button" role="tab" data-project-tab="${tab}" aria-selected="${tab === activeTab}" tabindex="${tab === activeTab ? "0" : "-1"}">${escapeHtml(tabLabels[tab])}</button>
            `).join("")}
          </div>
        </div>
      </div>

      <section class="project-content">
        <div class="page-shell">
          <div class="content-toolbar">
            <div>
              <p class="eyebrow">Sekcja projektu</p>
              <h2>${escapeHtml(tabLabels[activeTab])}</h2>
            </div>
            <div class="cluster">
              <button class="btn btn--secondary btn--small" type="button" data-confirmed-only aria-pressed="${state.confirmedOnly}">${state.confirmedOnly ? "Pokaż wszystkie dane" : "Pokaż tylko dane potwierdzone"}</button>
              <button class="btn btn--secondary btn--small" type="button" data-copy-section>Skopiuj link do sekcji</button>
            </div>
          </div>
          ${renderProjectTab(activeTab)}
        </div>
      </section>
    `;
  }

  function metric(label, value, note, credibility, extraClass = "") {
    return `
      <div class="metric ${escapeHtml(extraClass)}">
        <span class="metric-label">${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
        <small>${escapeHtml(note)}</small>
        <div style="margin-top:8px">${badge(credibility, true)}</div>
      </div>
    `;
  }

  function renderReferenceDates(item) {
    const references = Array.isArray(item.referenceDates) ? item.referenceDates : [];
    if (!references.length) return "";
    return `
      <section class="reference-dates" aria-labelledby="reference-dates-title">
        <div class="reference-dates-heading">
          <div>
            <span class="metric-label">Element opcjonalny</span>
            <h2 id="reference-dates-title">Dodatkowe terminy i punkty odniesienia</h2>
          </div>
          <p>Ta sekcja pojawia się tylko wtedy, gdy projekt ma ważny termin zewnętrzny, np. ustawowy, unijny, umowny lub wynikający z uchwały.</p>
        </div>
        <div class="reference-date-list">
          ${references.map((reference) => {
            const span = referenceSpan(reference, item);
            return `
              <article class="reference-date-row">
                <div>
                  <strong>${escapeHtml(reference.label)}</strong>
                  <span>${escapeHtml(reference.type || "punkt odniesienia")}</span>
                </div>
                <div class="reference-date-value">${formatDate(reference.date)}</div>
                <div class="reference-date-context">
                  ${span ? `<strong>Do bieżącego terminu projektu: ${escapeHtml(span)}</strong>` : ""}
                  <p>${escapeHtml(reference.note || "")}</p>
                </div>
                <div>${sourceButtons(reference.sourceIds || [])}</div>
              </article>`;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderProjectTab(tab) {
    switch (tab) {
      case "timeline": return renderTimeline();
      case "milestones": return renderMilestones();
      case "responsibility": return renderResponsibility();
      case "questions": return renderQuestions();
      case "risks": return renderRisks();
      case "claims": return renderClaims();
      case "sources": return renderSources();
      case "history": return renderHistory();
      default: return renderSummary();
    }
  }

  function renderSummary() {
    const s = project.summary;
    const confirmedOnly = state.confirmedOnly;
    return `
      <div class="summary-grid">
        ${summaryBox("Co ma powstać?", `<p>${escapeHtml(s.what)}</p>${sourceButtons(["S1", "S5"])}`, "official")}
        ${summaryBox("Dlaczego projekt jest ważny?", `<p>${escapeHtml(s.why)}</p>${sourceButtons(["S1", "S3", "S5"])}`, "official")}
        ${summaryBox("Co jest potwierdzone?", `<ul>${s.confirmed.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>${sourceButtons(["S1", "S3", "S7"])}`, "independent")}
        ${confirmedOnly ? "" : summaryBox("Czego nadal nie wiemy?", `<ul>${s.unknown.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`, "noData")}
        ${confirmedOnly ? "" : summaryBox("Najważniejsze pytanie kontrolne", `<p><strong>${escapeHtml(s.keyQuestion)}</strong></p><a class="btn btn--secondary btn--small" href="${projectRoute("questions")}">Zobacz pytania</a>`, "analysis", "summary-box--question")}
        ${summaryBox("Stanowisko urzędu", `<p>${escapeHtml(s.officePosition)}</p>${sourceButtons(["S3"])}`, "independent")}
        ${confirmedOnly ? "" : summaryBox("Ocena fundacji", `<p>${escapeHtml(s.foundationAssessment)}</p>`, "analysis", "summary-box--analysis")}
      </div>
      ${confirmedOnly ? "" : renderConflictCard()}
      <div class="card card-body" style="margin-top:16px">
        <h3>Jak czytać terminy w rejestrze?</h3>
        <p><strong>Bieżący deadline</strong> jest pokazywany zawsze w tym samym miejscu. Jeżeli jeszcze nie minął, rejestr pokazuje dokładny czas pozostały do terminu; po jego przekroczeniu — dokładny czas opóźnienia w latach, miesiącach i dniach.</p>
        <p>Terminy zewnętrzne, takie jak obowiązek wynikający z prawa UE, ustawy, umowy lub uchwały, są prezentowane osobno jako <strong>punkty odniesienia</strong>. Dzięki temu projekt bez związku z UE nie ma sztucznego pola „Termin UE”.</p>
        <div class="disclaimer"><strong>Ważne:</strong> zielony licznik oznacza wyłącznie, że aktualny termin projektu jeszcze nie minął. Nie wyklucza wcześniejszych opóźnień względem innych, udokumentowanych terminów.</div>
      </div>
      <div class="card card-body" style="margin-top:16px">
        <h3>Legenda statusów danych</h3>
        ${renderLegend()}
      </div>
    `;
  }

  function summaryBox(title, content, credibility, extraClass = "") {
    return `
      <article class="summary-box ${extraClass}">
        <div class="cluster" style="justify-content:space-between; margin-bottom:12px">
          <h3 style="margin:0">${escapeHtml(title)}</h3>
          ${badge(credibility, true)}
        </div>
        ${content}
      </article>
    `;
  }

  function renderConflictCard() {
    const conflict = DATA.conflicts[0];
    const sourceA = sourceMap.get(conflict.sourceA);
    const sourceB = sourceMap.get(conflict.sourceB);
    return `
      <article class="card conflict-card" style="margin-top:16px" id="conflict-001">
        <div class="card-body">
          <div class="cluster" style="justify-content:space-between">
            <div>
              <p class="eyebrow">Nierozstrzygnięta rozbieżność</p>
              <h2>${escapeHtml(conflict.title)}</h2>
            </div>
            <div class="cluster">${badge("official", true)} ${badge("media", true)}</div>
          </div>
          <div class="conflict-values">
            <div class="conflict-value"><strong>${escapeHtml(conflict.statementA)}</strong><span class="muted small">${escapeHtml(sourceA.publisher)} · ${formatDate(sourceA.date)}</span></div>
            <div class="conflict-vs">VS</div>
            <div class="conflict-value"><strong>${escapeHtml(conflict.statementB)}</strong><span class="muted small">${escapeHtml(sourceB.publisher)} · ${formatDate(sourceB.date)}</span></div>
          </div>
          <p>${escapeHtml(conflict.explanation)}</p>
          <div class="cluster">
            ${sourceButtons([conflict.sourceA, conflict.sourceB])}
            <a class="btn btn--secondary btn--small" href="${projectRoute("questions")}">Pytanie ${escapeHtml(conflict.controlQuestionId)}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderTimeline() {
    let items = DATA.timeline.filter((item) => {
      return (!state.confirmedOnly || isConfirmed(item))
        && (state.timelineFilters.type === "all" || item.type === state.timelineFilters.type)
        && (state.timelineFilters.credibility === "all" || item.credibility === state.timelineFilters.credibility);
    });

    return `
      <div class="timeline-controls">
        <div class="field" style="min-width:210px">
          <label for="timeline-type">Typ wydarzenia</label>
          <select class="select" id="timeline-type" data-timeline-filter="type">
            ${option("all", "Wszystkie typy", state.timelineFilters.type)}
            ${["prawo", "decyzja", "finansowanie", "przetarg", "wdrożenie", "kontrola", "komunikat"].map((type) => option(type, capitalize(type), state.timelineFilters.type)).join("")}
          </select>
        </div>
        <div class="field" style="min-width:230px">
          <label for="timeline-credibility">Wiarygodność</label>
          <select class="select" id="timeline-credibility" data-timeline-filter="credibility">
            ${option("all", "Wszystkie oznaczenia", state.timelineFilters.credibility)}
            ${option("official", "Źródło oficjalne", state.timelineFilters.credibility)}
            ${option("independent", "Raport niezależny", state.timelineFilters.credibility)}
            ${option("simulation", "Symulacja PoC", state.timelineFilters.credibility)}
          </select>
        </div>
      </div>
      ${items.length ? `<div class="timeline">${items.map(renderTimelineItem).join("")}</div>` : renderEmpty("Brak wydarzeń spełniających wybrane kryteria.")}
    `;
  }

  function renderTimelineItem(item) {
    return `
      <div class="timeline-item" id="${escapeHtml(item.id)}">
        <div class="timeline-date">${escapeHtml(item.displayDate)}</div>
        <details class="timeline-card">
          <summary>
            <div>
              <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
              <div class="cluster">
                <span class="small muted">Typ: ${escapeHtml(capitalize(item.type))}</span>
                ${badge(item.credibility, true)}
                ${item.simulation ? badge("simulation", true) : `<span class="small muted">Wpis oparty na źródłach</span>`}
              </div>
            </div>
          </summary>
          <div class="timeline-details">
            <p>${escapeHtml(item.description)}</p>
            <p class="small"><strong>Status wpisu:</strong> ${item.simulation ? "symulowany" : "rzeczywiste wydarzenie opisane w źródłach"}${item.future ? "; wydarzenie przyszłe wynikające z oficjalnego planu" : ""}.</p>
            ${sourceButtons(item.sourceIds)}
          </div>
        </details>
      </div>
    `;
  }

  function renderMilestones() {
    const items = DATA.milestones.filter((item) => !state.confirmedOnly || isConfirmed(item));
    if (!items.length) {
      return `${renderEmpty("Wszystkie kamienie milowe w tym PoC są symulowane. Wyłącz filtr „tylko dane potwierdzone”, aby je zobaczyć.")}`;
    }
    return `
      <div class="disclaimer" style="margin-bottom:16px"><strong>Uwaga:</strong> cały poniższy harmonogram wykonawczy jest symulacją produktu. Nie opisuje rzeczywistego stanu projektu AML.</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Etap</th><th>Termin planowany</th><th>Termin rzeczywisty</th><th>Status</th><th>Właściciel</th><th>Przyczyna opóźnienia</th><th>Dowód</th><th>Aktualizacja</th></tr></thead>
          <tbody>
            ${items.map((item) => `
              <tr id="${escapeHtml(item.id)}">
                <td><strong>${escapeHtml(item.name)}</strong><div style="margin-top:7px">${badge("simulation", true)}</div></td>
                <td>${formatDate(item.plannedDate)}</td>
                <td>${item.actualDate ? formatDate(item.actualDate) : "—"}</td>
                <td>${escapeHtml(item.status)}</td>
                <td>${escapeHtml(item.owner)}</td>
                <td>${escapeHtml(item.delayReason)}</td>
                <td>${escapeHtml(item.evidence)}${item.sourceIds.length ? `<div style="margin-top:7px">${sourceButtons(item.sourceIds)}</div>` : ""}</td>
                <td>${formatDate(item.updatedAt)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderResponsibility() {
    const items = DATA.responsibilities.filter((item) => !state.confirmedOnly || isConfirmed(item));
    return `
      <div class="disclaimer" style="margin-bottom:18px"><strong>Ważne:</strong> aktualny kierownik instytucji nie odpowiada automatycznie za decyzje poprzedników. Mapa pokazuje formalne role i zakresy odpowiedzialności, a nie ustalenie winy.</div>
      <div class="card card-body" style="margin-bottom:18px">
        <h3>Łańcuch odpowiedzialności funkcjonalnej</h3>
        <div class="chain" aria-label="Łańcuch instytucji">
          ${["Unia Europejska", "Ministerstwo Cyfryzacji", "UKE", "MSWiA / CPR", "Operatorzy telekomunikacyjni", "Służby ratunkowe"].map((name, index, array) => `${index ? '<span class="chain-arrow" aria-hidden="true">→</span>' : ""}<div class="chain-step">${escapeHtml(name)}</div>`).join("")}
        </div>
      </div>
      <div class="stack">
        ${items.map((item) => `
          <article class="card responsibility-card" id="${escapeHtml(item.id)}">
            <div class="cluster" style="justify-content:space-between">
              <div><h3>${escapeHtml(item.institution)}</h3><p class="responsibility-role">${escapeHtml(item.role)}</p></div>
              ${badge(item.credibility, true)}
            </div>
            <dl class="definition-list">
              <dt>Aktualny posiadacz roli</dt><dd>${escapeHtml(item.currentHolder)}</dd>
              <dt>Okres odpowiedzialności</dt><dd>${escapeHtml(item.holderPeriod)}</dd>
              <dt>Zakres</dt><dd>${escapeHtml(item.scope)}</dd>
              <dt>Podstawa</dt><dd>${escapeHtml(item.legalBasis)}</dd>
              <dt>Decyzje przypisane do roli</dt><dd><ul>${item.decisions.map((decision) => `<li>${escapeHtml(decision)}</li>`).join("")}</ul></dd>
              <dt>Źródła</dt><dd>${sourceButtons(item.sourceIds)}</dd>
            </dl>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderQuestions() {
    let items = DATA.questions.filter((item) => {
      return (!state.confirmedOnly || isConfirmed(item))
        && (state.questionFilters.status === "all" || item.status === state.questionFilters.status)
        && (state.questionFilters.institution === "all" || item.addressee === state.questionFilters.institution);
    });

    if (state.confirmedOnly && !items.length) {
      return renderEmpty("Wszystkie pytania i ich statusy w tym PoC są symulowane. Filtr „tylko dane potwierdzone” ukrywa je prawidłowo.");
    }

    const statuses = ["Przygotowane", "Wysłane", "Oczekuje na odpowiedź", "Odpowiedziano", "Częściowa odpowiedź", "Bezczynność", "Skarga"];
    const institutions = [...new Set(DATA.questions.map((item) => item.addressee))];
    return `
      <div class="disclaimer" style="margin-bottom:16px"><strong>Uwaga:</strong> pytania, daty wysłania, terminy i odpowiedzi w tej sekcji są wymyślone wyłącznie na potrzeby demonstracji.</div>
      <div class="question-controls">
        <div class="field" style="min-width:220px">
          <label for="question-status">Status</label>
          <select class="select" id="question-status" data-question-filter="status">
            ${option("all", "Wszystkie statusy", state.questionFilters.status)}
            ${statuses.map((status) => option(status, status, state.questionFilters.status)).join("")}
          </select>
        </div>
        <div class="field" style="min-width:300px">
          <label for="question-institution">Instytucja</label>
          <select class="select" id="question-institution" data-question-filter="institution">
            ${option("all", "Wszystkie instytucje", state.questionFilters.institution)}
            ${institutions.map((institution) => option(institution, institution, state.questionFilters.institution)).join("")}
          </select>
        </div>
      </div>
      ${items.length ? `<div class="ticket-list">${items.map(renderQuestion).join("")}</div>` : renderEmpty("Brak pytań spełniających wybrane kryteria.")}
    `;
  }

  function renderQuestion(item) {
    return `
      <article class="ticket" id="${escapeHtml(item.id)}">
        <div>
          <div class="ticket-id">${escapeHtml(item.id)}</div>
          <span class="ticket-addressee">${escapeHtml(item.addressee)}</span>
          <div style="margin-top:10px">${badge("simulation", true)}</div>
        </div>
        <div>
          <p class="ticket-text">${escapeHtml(item.text)}</p>
          <div class="ticket-response"><strong>Odpowiedź urzędu:</strong><br>${escapeHtml(item.response)}</div>
          <div style="margin-top:10px">${sourceButtons(item.sourceIds)}</div>
        </div>
        <div class="ticket-side">
          <span><strong>Status:</strong> ${escapeHtml(item.status)}</span>
          <span><strong>Wysłano:</strong> ${item.sentDate ? formatDate(item.sentDate) : "nie wysłano"}</span>
          <span><strong>Termin:</strong> ${item.statutoryDeadline ? formatDate(item.statutoryDeadline) : "nie rozpoczął biegu"}</span>
          <div class="completeness">
            <span><strong>Kompletność odpowiedzi:</strong> ${item.completeness}%</span>
            <div class="completeness-track"><div class="completeness-value" style="width:${item.completeness}%"></div></div>
          </div>
        </div>
      </article>
    `;
  }

  function renderRisks() {
    const items = DATA.risks.filter((item) => !state.confirmedOnly || isConfirmed(item));
    return `
      <div class="disclaimer" style="margin-bottom:16px"><strong>Zasada:</strong> potwierdzona przeszkoda, oficjalne wyjaśnienie, wniosek analityczny i symulacja są prezentowane jako odrębne kategorie.</div>
      ${items.length ? `<div class="risk-grid">${items.map((item) => `
        <article class="card risk-card" id="${escapeHtml(item.id)}">
          <div class="cluster" style="justify-content:space-between"><span class="claim-id">${escapeHtml(item.id)}</span>${badge(item.credibility, true)}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <div class="risk-meta">
            <span><strong>Klasyfikacja:</strong> ${escapeHtml(item.classification)}</span>
            <span class="impact impact--${escapeHtml(item.impact)}">Wpływ: ${escapeHtml(item.impact)}</span>
          </div>
          <div style="margin-top:12px">${sourceButtons(item.sourceIds)}</div>
        </article>
      `).join("")}</div>` : renderEmpty("Brak potwierdzonych przeszkód spełniających kryteria.")}
    `;
  }

  function renderClaims() {
    const items = DATA.claims.filter((item) => !state.confirmedOnly || isConfirmed(item));
    return `
      <div class="disclaimer" style="margin-bottom:16px"><strong>Kluczowa sekcja:</strong> każde twierdzenie jest atomowe, ma status wiarygodności, źródła, datę weryfikacji i informację o sprzecznych danych.</div>
      ${items.length ? `<div class="claim-grid">${items.map((item) => `
        <article class="card claim-card" id="${escapeHtml(item.id)}">
          <div class="cluster" style="justify-content:space-between"><span class="claim-id">${escapeHtml(item.id)}</span>${badge(item.credibility, true)}</div>
          <h3>${escapeHtml(item.text)}</h3>
          ${item.conflictingData ? `<div class="conflict-note"><strong>Sprzeczne dane / ograniczenie:</strong> ${escapeHtml(item.conflictingData)}</div>` : ""}
          <div class="claim-meta">
            <span><strong>Zweryfikowano:</strong> ${formatDate(item.verifiedAt)}</span>
            <span><strong>Autor:</strong> ${escapeHtml(item.verifiedBy)}</span>
          </div>
          <div style="margin-top:12px">${sourceButtons(item.sourceIds)}</div>
        </article>
      `).join("")}</div>` : renderEmpty("Brak twierdzeń spełniających kryteria.")}
    `;
  }

  function renderSources() {
    const items = DATA.sources.filter((item) => !state.confirmedOnly || isConfirmed(item));
    return `
      <div class="source-grid">
        ${items.map((item) => `
          <article class="card source-card" id="source-${escapeHtml(item.id)}">
            <div>
              <div class="cluster" style="justify-content:space-between"><span class="source-id">${escapeHtml(item.id)}</span>${badge(item.credibility, true)}</div>
              <h3>${escapeHtml(item.title)}</h3>
              <div class="source-meta">
                <span>${escapeHtml(item.publisher)}</span>
                <span>${formatDate(item.date)}</span>
                <span>${escapeHtml(sourceTypeLabel(item.type))}</span>
              </div>
            </div>
            <p>${escapeHtml(item.description)}</p>
            <div class="source-actions">
              <button class="btn btn--secondary btn--small" type="button" data-source-id="${escapeHtml(item.id)}">Szczegóły źródła</button>
              <a class="btn btn--ghost btn--small" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Otwórz dokument ↗</a>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderHistory() {
    const items = DATA.changeHistory.filter((item) => !state.confirmedOnly || isConfirmed(item));
    if (!items.length) return renderEmpty("Historia zmian w tym PoC jest w całości symulowana. Wyłącz filtr, aby zobaczyć przykładowe wpisy.");
    return `
      <div class="disclaimer" style="margin-bottom:16px"><strong>Uwaga:</strong> poniższe wpisy są demonstracją mechanizmu audytowalnej historii zmian.</div>
      <div class="history-list">
        ${items.map((item) => `
          <article class="history-item">
            <div><strong>${formatDate(item.date)}</strong><div style="margin-top:7px">${badge("simulation", true)}</div></div>
            <div><h3>${escapeHtml(item.title)}</h3><p class="muted">${escapeHtml(item.description)}</p></div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderMethodology() {
    return `
      <section class="page">
        <div class="page-shell">
          <div class="page-header">
            <div>
              <p class="eyebrow">Wersja ${escapeHtml(DATA.meta.methodologyVersion)}</p>
              <h1>Metodologia</h1>
              <p>Jak portal rozdziela fakty, formalne role, opinie, relacje medialne, braki danych i demonstracyjne symulacje.</p>
            </div>
          </div>

          <div class="methodology-grid">
            ${DATA.methodology.principles.map((principle) => `
              <article class="card method-card"><h3>${escapeHtml(principle.title)}</h3><p>${escapeHtml(principle.text)}</p></article>
            `).join("")}
          </div>

          <section class="section">
            <div class="section-heading"><div><p class="eyebrow">Proces redakcyjny</p><h2>Od projektu do weryfikowalnego twierdzenia</h2></div></div>
            <ol class="workflow">${DATA.methodology.workflow.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
          </section>

          <section class="section">
            <div class="section-heading"><div><p class="eyebrow">Oznaczenia</p><h2>Legenda wiarygodności</h2></div></div>
            ${renderLegend()}
          </section>

          <section class="section">
            <div class="about-callout">
              <h2>Granica odpowiedzialności portalu</h2>
              <p>Rejestr nie orzeka o winie prawnej i nie przypisuje aktualnym kierownikom odpowiedzialności za cały historyczny przebieg projektu. Pokazuje, jaka instytucja lub rola ma formalny zakres działania oraz jakie dokumenty opisują konkretną decyzję.</p>
              <p>Brak dokumentu w rejestrze nie oznacza automatycznie, że dokument nie istnieje lub że doszło do zaniedbania. Urząd powinien mieć możliwość przedstawienia swojego stanowiska i uzupełnienia materiału źródłowego.</p>
              <div style="margin-top:16px">${badge("simulation")}</div>
              <p class="small" style="margin-top:10px">Dane symulowane w tym PoC nie są rzeczywistymi ustaleniami i nie powinny być publikowane jako informacje o stanie projektu.</p>
            </div>
          </section>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    return `
      <section class="page">
        <div class="page-shell">
          <div class="page-header">
            <div>
              <p class="eyebrow">O produkcie</p>
              <h1>Publiczny issue tracker zamiast kolejnego portalu informacyjnego</h1>
              <p>Rejestr Spraw Publicznych porządkuje realizację projektów państwowych jako zestaw terminów, ról, decyzji, blokad, pytań i dowodów.</p>
            </div>
          </div>

          <div class="grid-2">
            <article class="card card-body">
              <h2>Problem</h2>
              <p>Informacje o dużych projektach publicznych są zwykle rozproszone między ustawami, stronami resortów, dokumentacją finansowania, raportami kontrolnymi i odpowiedziami na wnioski.</p>
            </article>
            <article class="card card-body">
              <h2>Rozwiązanie PoC</h2>
              <p>Jedna karta projektu pokazuje różnicę między terminem prawnym i planem wykonawczym, rozdziela odpowiedzialność instytucji od odpowiedzialności osoby oraz łączy twierdzenia z dokumentami.</p>
            </article>
            <article class="card card-body">
              <h2>Dla kogo</h2>
              <p>Obywatele, media, organizacje watchdogowe, analitycy, parlamentarzyści oraz urzędy chcące publikować uporządkowany status prac.</p>
            </article>
            <article class="card card-body">
              <h2>Czego PoC nie robi</h2>
              <p>Nie jest systemem urzędowym, nie prowadzi postępowań, nie orzeka o winie i nie potwierdza rzeczywistego postępu wykonawczego symulowanych kamieni milowych.</p>
            </article>
          </div>

          <section class="section">
            <div class="about-callout">
              <p class="eyebrow" style="color:#a9c3dc">Demonstracja jednego projektu</p>
              <h2>${escapeHtml(project.title)}</h2>
              <p>Projekt AML został wybrany, ponieważ łączy warstwę prawną, finansowanie unijne, kilka instytucji, zależności techniczne i raport kontrolny. Pozwala więc pokazać pełny model publicznego issue trackera.</p>
              <a class="btn btn--secondary" href="${projectRoute("summary")}">Otwórz projekt AML</a>
            </div>
          </section>
        </div>
      </section>
    `;
  }

  function renderNotFound() {
    return `
      <section class="page"><div class="page-shell"><div class="empty-state"><h1>Nie znaleziono strony</h1><p>Podany adres nie istnieje w tej demonstracji.</p><a class="btn btn--primary" href="#/">Wróć na start</a></div></div></section>
    `;
  }

  function renderLegend() {
    return `<div class="legend">${Object.keys(DATA.badges).map((key) => badge(key)).join("")}</div>`;
  }

  function renderEmpty(text) {
    return `<div class="empty-state"><h3>Brak danych do wyświetlenia</h3><p>${escapeHtml(text)}</p></div>`;
  }

  function capitalize(value) {
    const text = String(value || "");
    return text.charAt(0).toLocaleUpperCase("pl") + text.slice(1);
  }

  function buildSearchIndex() {
    const entries = [];
    DATA.projects.forEach((item) => entries.push({
      type: "Projekt",
      title: item.title,
      subtitle: `${item.id} · ${item.leadInstitution || item.beneficiary}`,
      searchText: [item.id, item.title, item.fullName, item.acronym, item.leadInstitution, item.beneficiary, item.partner, item.area.join(" ")].join(" "),
      route: projectRoute("summary")
    }));

    DATA.responsibilities.forEach((item) => {
      entries.push({
        type: "Instytucja",
        title: item.institution,
        subtitle: item.role,
        searchText: [item.institution, item.role, item.scope].join(" "),
        route: projectRoute("responsibility"),
        scrollTo: item.id
      });
      if (!item.currentHolder.startsWith("Nie dotyczy") && !item.currentHolder.startsWith("Wiele")) {
        entries.push({
          type: "Osoba / rola",
          title: item.currentHolder.split(" — ")[0],
          subtitle: item.currentHolder.split(" — ")[1] || item.role,
          searchText: [item.currentHolder, item.institution, item.role].join(" "),
          route: projectRoute("responsibility"),
          scrollTo: item.id
        });
      }
    });

    DATA.questions.forEach((item) => entries.push({
      type: "Pytanie",
      title: item.id,
      subtitle: item.text,
      searchText: [item.id, item.text, item.addressee, item.status].join(" "),
      route: projectRoute("questions"),
      scrollTo: item.id
    }));

    DATA.sources.forEach((item) => entries.push({
      type: "Źródło",
      title: `${item.id} · ${item.title}`,
      subtitle: `${item.publisher} · ${sourceTypeLabel(item.type)}`,
      searchText: [item.id, item.title, item.publisher, item.description, sourceTypeLabel(item.type)].join(" "),
      sourceId: item.id
    }));

    DATA.claims.forEach((item) => entries.push({
      type: "Twierdzenie",
      title: item.id,
      subtitle: item.text,
      searchText: [item.id, item.text].join(" "),
      route: projectRoute("claims"),
      scrollTo: item.id
    }));

    return entries.map((entry) => ({ ...entry, normalized: normalize(`${entry.title} ${entry.subtitle} ${entry.searchText}`) }));
  }

  function performSearch(query) {
    const normalized = normalize(query.trim());
    if (normalized.length < 2) return [];
    const tokens = normalized.split(/\s+/).filter(Boolean);
    return searchIndex
      .map((entry) => {
        let score = 0;
        tokens.forEach((token) => {
          if (normalize(entry.title).includes(token)) score += 5;
          if (entry.normalized.includes(token)) score += 2;
        });
        return { entry, score };
      })
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((result) => result.entry);
  }

  function updateSearch(input) {
    const wrap = input.closest("[data-search-wrap]");
    const resultsNode = wrap?.querySelector("[data-search-results]");
    if (!resultsNode) return;
    const query = input.value;
    const results = performSearch(query);

    if (query.trim().length < 2) {
      resultsNode.hidden = true;
      input.setAttribute("aria-expanded", "false");
      resultsNode.innerHTML = "";
      return;
    }

    resultsNode.hidden = false;
    input.setAttribute("aria-expanded", "true");
    resultsNode.innerHTML = results.length
      ? results.map((entry) => `
          <button class="search-result" type="button" role="option"
            ${entry.sourceId ? `data-search-source="${escapeHtml(entry.sourceId)}"` : `data-search-route="${escapeHtml(entry.route)}"`}
            ${entry.scrollTo ? `data-search-scroll="${escapeHtml(entry.scrollTo)}"` : ""}>
            <span class="search-result-type">${escapeHtml(entry.type)}</span>
            <span><strong>${escapeHtml(entry.title)}</strong><br><span class="small muted">${escapeHtml(entry.subtitle)}</span></span>
            <span aria-hidden="true">›</span>
          </button>
        `).join("")
      : `<div class="search-empty">Brak wyników dla „${escapeHtml(query)}”.</div>`;
  }

  function openSourceModal(sourceId, trigger = null) {
    const source = sourceMap.get(sourceId);
    if (!source) return;
    state.lastModalTrigger = trigger || document.activeElement;
    modalContent.innerHTML = `
      <p class="eyebrow">Źródło ${escapeHtml(source.id)}</p>
      <h2 id="modal-title">${escapeHtml(source.title)}</h2>
      <p id="modal-description">${escapeHtml(source.description)}</p>
      <dl class="definition-list">
        <dt>Wydawca</dt><dd>${escapeHtml(source.publisher)}</dd>
        <dt>Data</dt><dd>${formatDate(source.date)}</dd>
        <dt>Typ</dt><dd>${escapeHtml(sourceTypeLabel(source.type))}</dd>
        <dt>Wiarygodność</dt><dd>${badge(source.credibility)}</dd>
      </dl>
      <span class="modal-source-url">${escapeHtml(source.url)}</span>
      <div class="cluster" style="margin-top:18px">
        <a class="btn btn--primary" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">Otwórz źródło ↗</a>
        <button class="btn btn--secondary" type="button" data-copy-source-url="${escapeHtml(source.url)}">Kopiuj adres</button>
      </div>
    `;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close")?.focus();
  }

  function closeSourceModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.lastModalTrigger?.focus?.();
  }

  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);
    } catch (_error) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      showToast(copied ? successMessage : "Nie udało się skopiować. Zaznacz adres ręcznie.");
    }
  }

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function closeMobileMenu() {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Otwórz menu");
  }

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.matches("[data-global-search]")) updateSearch(target);
    if (target.matches('[data-project-filter="search"]')) {
      state.projectFilters.search = target.value;
      const container = document.getElementById("project-results");
      if (container) {
        const filtered = getFilteredProjects();
        container.innerHTML = renderProjectResults(filtered);
        const count = document.getElementById("project-result-count");
        if (count) count.textContent = String(filtered.length);
      }
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-project-filter]")) {
      const key = target.dataset.projectFilter;
      state.projectFilters[key] = target.value;
      render();
    }
    if (target.matches("[data-timeline-filter]")) {
      state.timelineFilters[target.dataset.timelineFilter] = target.value;
      render();
    }
    if (target.matches("[data-question-filter]")) {
      state.questionFilters[target.dataset.questionFilter] = target.value;
      render();
    }
  });

  document.addEventListener("click", (event) => {
    const sourceTrigger = event.target.closest("[data-source-id]");
    if (sourceTrigger) {
      openSourceModal(sourceTrigger.dataset.sourceId, sourceTrigger);
      return;
    }

    const closeTrigger = event.target.closest("[data-close-modal]");
    if (closeTrigger) {
      closeSourceModal();
      return;
    }

    const copySource = event.target.closest("[data-copy-source-url]");
    if (copySource) {
      copyText(copySource.dataset.copySourceUrl, "Skopiowano adres źródła.");
      return;
    }

    const searchSource = event.target.closest("[data-search-source]");
    if (searchSource) {
      openSourceModal(searchSource.dataset.searchSource, searchSource);
      searchSource.closest("[data-search-results]").hidden = true;
      return;
    }

    const searchRoute = event.target.closest("[data-search-route]");
    if (searchRoute) {
      state.pendingScroll = searchRoute.dataset.searchScroll || null;
      const route = searchRoute.dataset.searchRoute;
      if (window.location.hash === route) render();
      else window.location.hash = route;
      return;
    }

    const tab = event.target.closest("[data-project-tab]");
    if (tab) {
      window.location.hash = projectRoute(tab.dataset.projectTab).replace(/^#/, "");
      return;
    }

    const confirmedButton = event.target.closest("[data-confirmed-only]");
    if (confirmedButton) {
      state.confirmedOnly = !state.confirmedOnly;
      render();
      showToast(state.confirmedOnly ? "Pokazano wyłącznie dane potwierdzone." : "Przywrócono wszystkie kategorie danych.");
      return;
    }

    const printButton = event.target.closest("[data-print]");
    if (printButton) {
      window.print();
      return;
    }

    const copySection = event.target.closest("[data-copy-section]");
    if (copySection) {
      copyText(window.location.href, "Skopiowano link do bieżącej sekcji.");
      return;
    }

    const viewButton = event.target.closest("[data-project-view]");
    if (viewButton) {
      state.projectView = viewButton.dataset.projectView;
      render();
      return;
    }

    if (!event.target.closest("[data-search-wrap]")) {
      document.querySelectorAll("[data-search-results]").forEach((node) => {
        node.hidden = true;
        node.closest("[data-search-wrap]")?.querySelector("[data-global-search]")?.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSourceModal();
      closeMobileMenu();
      document.querySelectorAll("[data-search-results]").forEach((node) => node.hidden = true);
    }

    const currentTab = event.target.closest("[role=tab]");
    if (currentTab && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      const tabs = [...document.querySelectorAll("[role=tab]")];
      const index = tabs.indexOf(currentTab);
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      event.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    }

    if (!modal.hidden && event.key === "Tab") {
      const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  menuToggle.addEventListener("click", () => {
    const open = !mainNav.classList.contains("is-open");
    mainNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
  });

  window.addEventListener("hashchange", render);

  if (!window.location.hash) {
    window.location.hash = "#/";
  } else {
    render();
  }
})();
