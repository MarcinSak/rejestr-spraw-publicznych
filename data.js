/*
 * Rejestr Spraw Publicznych — dane demonstracyjne PoC
 * Stan warstwy faktograficznej: 3 sierpnia 2026 r.
 * Dane oznaczone jako simulation: true są wymyślone wyłącznie na potrzeby demonstracji.
 */
window.PROJECT_DATA = {
  meta: {
    productName: "Rejestr Spraw Publicznych",
    tagline: "Fakty, terminy, odpowiedzialność",
    dataAsOf: "2026-08-03",
    pocNotice: "To demonstracyjny proof of concept. Część danych jest symulowana i wyraźnie oznaczona.",
    methodologyVersion: "PoC 1.0"
  },

  badges: {
    official: {
      label: "POTWIERDZONE – ŹRÓDŁO OFICJALNE",
      shortLabel: "ŹRÓDŁO OFICJALNE",
      className: "badge--official"
    },
    independent: {
      label: "POTWIERDZONE – RAPORT NIEZALEŻNY",
      shortLabel: "RAPORT NIEZALEŻNY",
      className: "badge--independent"
    },
    media: {
      label: "RELACJA MEDIALNA",
      shortLabel: "MEDIA",
      className: "badge--media"
    },
    analysis: {
      label: "WNIOSEK ANALITYCZNY",
      shortLabel: "ANALIZA",
      className: "badge--analysis"
    },
    noData: {
      label: "BRAK DANYCH",
      shortLabel: "BRAK DANYCH",
      className: "badge--no-data"
    },
    simulation: {
      label: "SYMULACJA POC – NIE PUBLIKOWAĆ",
      shortLabel: "SYMULACJA POC",
      className: "badge--simulation"
    }
  },

  sourceTypes: {
    OFFICIAL_DOCUMENT: "DOKUMENT URZĘDOWY",
    AUDIT_REPORT: "RAPORT KONTROLNY",
    LEGAL_ACT: "AKT PRAWNY",
    FOI_RESPONSE: "ODPOWIEDŹ NA WNIOSEK",
    MEDIA: "MEDIA",
    FOUNDATION_ANALYSIS: "ANALIZA FUNDACJI",
    SIMULATION: "SYMULACJA"
  },

  sources: [
    {
      id: "S1",
      title: "AML – strona projektu",
      publisher: "Urząd Komunikacji Elektronicznej",
      date: "2024-12-12",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://www.uke.gov.pl/projekty/aml/",
      description: "Oficjalna karta projektu zawierająca cel, beneficjenta, partnera, budżet, źródła finansowania i okres realizacji 01.07.2024–31.12.2027."
    },
    {
      id: "S2",
      title: "Ważny krok do wprowadzenia usługi AML w Polsce",
      publisher: "Ministerstwo Cyfryzacji",
      date: "2024-09-10",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://www.gov.pl/web/cyfryzacja/wazny-krok-do-wprowadzenia-uslugi-aml-w-polsce",
      description: "Komunikat o pozytywnej opinii Komitetu Rady Ministrów ds. Cyfryzacji dla projektu AML."
    },
    {
      id: "S3",
      title: "Funkcjonowanie systemu powiadamiania ratunkowego w zakresie numeru alarmowego 112",
      publisher: "Najwyższa Izba Kontroli",
      date: "2025-04-01",
      type: "AUDIT_REPORT",
      credibility: "independent",
      url: "https://www.nik.gov.pl/plik/id,30784,vp,33851.pdf",
      description: "Raport kontrolny NIK opisujący funkcjonowanie systemu 112, brak wdrożenia AML, odpowiedzialność instytucjonalną oraz przyczyny i skalę opóźnienia."
    },
    {
      id: "S4",
      title: "Telefon alarmowy 112 – system wymaga poprawek",
      publisher: "Najwyższa Izba Kontroli",
      date: "2025-06-05",
      type: "AUDIT_REPORT",
      credibility: "independent",
      url: "https://www.nik.gov.pl/najnowsze-informacje-o-wynikach-kontroli/telefon-alarmowy-112.html",
      description: "Skrót wyników kontroli NIK, w tym informacje o AML, lokalizacji opartej na BTS i opóźnieniu względem wymogów unijnych."
    },
    {
      id: "S5",
      title: "Advance Mobile Location w Polsce – usługa ratująca życie",
      publisher: "Ministerstwo Cyfryzacji",
      date: "2024-03-06",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://www.gov.pl/web/cyfryzacja/advance-mobile-location-w-polsce--usluga-ratujaca-zycie",
      description: "Komunikat o rozpoczęciu prac nad AML, planie uruchomienia w 2027 r., sposobie działania oraz publicznym szacunku 67 uratowanych osób rocznie."
    },
    {
      id: "S6",
      title: "UKE realizuje projekt wdrożenia systemu AML w Polsce",
      publisher: "Urząd Komunikacji Elektronicznej",
      date: "2024-12-16",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://www.uke.gov.pl/akt/uke-realizuje-projekt-wdrozenia-systemu-aml-w-polsce,566.html",
      description: "Oficjalny komunikat UKE o porozumieniu o dofinansowanie i rozpoczęciu realizacji projektu."
    },
    {
      id: "S7",
      title: "Nowy system AML zwiększy dokładność lokalizacji połączeń alarmowych i przyspieszy pomoc",
      publisher: "Fundusze Europejskie na Rozwój Cyfrowy / CPPC",
      date: "2026-05-25",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://rozwojcyfrowy.gov.pl/historie-sukcesow/nowy-system-aml-zwiekszy-dokladnosc-lokalizacji-polaczen-alarmowych-i-przyspieszy-pomoc/",
      description: "Materiał z 25.05.2026 r. nadal opisujący projekt AML jako wdrażany i potwierdzający jego wartość oraz cel."
    },
    {
      id: "S8",
      title: "Dyrektywa (UE) 2018/1972 – Europejski Kodeks Łączności Elektronicznej",
      publisher: "EUR-Lex / Unia Europejska",
      date: "2018-12-11",
      type: "LEGAL_ACT",
      credibility: "official",
      url: "https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32018L1972",
      description: "Akt prawny ustanawiający Europejski Kodeks Łączności Elektronicznej, w tym wymagania dotyczące informacji o lokalizacji osoby wykonującej połączenie alarmowe."
    },
    {
      id: "S9",
      title: "Kierownictwo UKE",
      publisher: "Urząd Komunikacji Elektronicznej",
      date: "2026-08-03",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://www.uke.gov.pl/kontakt/kierownictwo/",
      description: "Oficjalna strona aktualnego kierownictwa UKE. W PoC służy wyłącznie do wskazania aktualnego posiadacza roli."
    },
    {
      id: "S10",
      title: "Kierownictwo Ministerstwa Cyfryzacji",
      publisher: "Ministerstwo Cyfryzacji",
      date: "2026-08-03",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://www.gov.pl/web/cyfryzacja/kierownictwo",
      description: "Oficjalna strona aktualnego kierownictwa Ministerstwa Cyfryzacji."
    },
    {
      id: "S11",
      title: "Ministerstwo Spraw Wewnętrznych i Administracji – kierownictwo",
      publisher: "Ministerstwo Spraw Wewnętrznych i Administracji",
      date: "2026-08-03",
      type: "OFFICIAL_DOCUMENT",
      credibility: "official",
      url: "https://www.gov.pl/web/mswia/ministerstwo-spraw-wewnetrznych-i-administracji",
      description: "Oficjalna strona resortu wskazująca aktualnego Ministra Spraw Wewnętrznych i Administracji."
    },
    {
      id: "S12",
      title: "Brak tego systemu kosztuje życie 28 osób rocznie",
      publisher: "Zero.pl",
      date: "2026-08-03",
      type: "MEDIA",
      credibility: "media",
      url: "https://zero.pl/news/operatorzy-112-uzywaja-przestarzalej-technologii-brak-aml-kosztuje-zycie-28-osob-rocznie",
      description: "Relacja medialna podająca, z powołaniem na dane Komisji Europejskiej, szacunek 28 uratowanych osób i 275 przypadków ograniczenia poważnych obrażeń rocznie. Wymaga weryfikacji metodologii w źródle pierwotnym."
    }
  ],

  projects: [
    {
      id: "RSP-000001",
      slug: "aml-polska",
      acronym: "AML",
      title: "Wdrożenie systemu Advanced Mobile Location w Polsce",
      fullName: "System lokalizacji użytkownika kontaktującego się na numery alarmowe w oparciu o dane pochodzące z telekomunikacyjnego urządzenia końcowego (Advanced Mobile Location)",
      area: ["bezpieczeństwo publiczne", "cyfryzacja", "numer alarmowy 112"],
      status: "Opóźniony / w realizacji",
      statusKey: "delayed-active",
      statusContext: "Opóźnienie dotyczy wcześniejszego obowiązku regulacyjnego; bieżący termin projektu jeszcze nie upłynął.",
      credibility: "official",

      /* Stały element modelu: bieżący termin projektu.
       * date może być null, gdy projekt nie ma wyznaczonego terminu.
       * Historia zmian jest osobnym, audytowalnym elementem — brak wpisów nie oznacza automatycznie, że termin nigdy nie był zmieniany.
       */
      deadline: {
        label: "Aktualny termin realizacji",
        date: "2027-12-31",
        basis: "Koniec oficjalnego okresu realizacji projektu",
        credibility: "official",
        sourceIds: ["S1", "S7"],
        changeTracking: {
          status: "not-established",
          changes: []
        }
      },

      /* Elementy opcjonalne. Mogą dotyczyć prawa UE, ustawy, umowy, KPO,
       * uchwały rządu lub innego punktu odniesienia. Nie są traktowane
       * jako uniwersalny „deadline projektu”.
       */
      referenceDates: [
        {
          id: "REF-001",
          label: "Termin wdrożenia wymogów UE",
          date: "2020-12-21",
          type: "obowiązek prawny",
          credibility: "official",
          sourceIds: ["S8", "S3"],
          note: "Punkt odniesienia używany przez NIK do oceny opóźnienia. Nie jest to pierwotny termin realizacji obecnego projektu finansowanego w latach 2024–2027."
        }
      ],

      officialPeriodStart: "2024-07-01",
      officialPeriodEnd: "2027-12-31",
      officialLaunchPlan: "2027",
      leadInstitution: "Urząd Komunikacji Elektronicznej",
      beneficiary: "Urząd Komunikacji Elektronicznej",
      partner: "Ministerstwo Cyfryzacji",
      budgetTotal: 32673112.00,
      euFunding: 26043737.57,
      nationalFunding: 6629374.43,
      lastUpdated: "2026-08-03",
      simulatedCompleteness: 48,
      openQuestions: 6,
      sourceIds: ["S1", "S3", "S5", "S7", "S8"],
      summary: {
        what: "AML ma automatycznie przekazywać służbom ratunkowym dokładną lokalizację telefonu osoby kontaktującej się z numerem alarmowym. System wykorzystuje dane z urządzenia końcowego, takie jak GPS/GNSS, bez konieczności instalowania osobnej aplikacji przez użytkownika.",
        why: "Obecnie lokalizacja opiera się głównie na danych sieci operatora i stacjach BTS. Oficjalne materiały opisują AML jako rozwiązanie pozwalające ograniczyć błąd lokalizacji z setek metrów lub kilometrów do około 5 metrów na zewnątrz i średnio około 25 metrów w budynkach.",
        confirmed: [
          "UKE jest beneficjentem, a Ministerstwo Cyfryzacji partnerem projektu.",
          "Oficjalny okres realizacji trwa od 01.07.2024 do 31.12.2027.",
          "Wartość projektu wynosi 32 673 112,00 zł.",
          "NIK wskazała czteroletnie opóźnienie w 2024 r. i siedmioletnie opóźnienie przy uruchomieniu w 2027 r. względem wymogów unijnych."
        ],
        unknown: [
          "Brak publicznie potwierdzonego, szczegółowego harmonogramu wykonawczego z właścicielami etapów.",
          "Brak potwierdzonej w zestawie źródeł informacji o głównym wykonawcy integracji i wartości jego umowy.",
          "Brak rozstrzygnięcia rozbieżności między szacunkami 67 i 28 uratowanych osób rocznie."
        ],
        keyQuestion: "Czy obowiązujący harmonogram zapewnia realne uruchomienie ogólnopolskie do 31.12.2027 r. i jakie mierzalne kryteria pozwalają dziś ocenić postęp?",
        officePosition: "Ministerstwo Cyfryzacji wyjaśniło NIK, że 42 miesiące to okres adekwatny ze względu na złożoność systemu, automatyczne działanie, integracje oraz zakres testów. Według wyjaśnień przytoczonych przez NIK eksperci Komitetu Rady Ministrów ds. Cyfryzacji nie zgłosili zastrzeżeń do harmonogramu.",
        foundationAssessment: "Publiczne źródła potwierdzają uruchomienie projektu i finansowanie, ale nie pozwalają obywatelowi samodzielnie ocenić bieżącego postępu na poziomie etapów wykonawczych. To wniosek analityczny na podstawie zakresu materiałów ujętych w tym PoC, a nie ustalenie prawne."
      }
    }
  ],

  timeline: [
    {
      id: "T-001",
      date: "2018-12-11",
      displayDate: "11.12.2018",
      title: "Przyjęcie Europejskiego Kodeksu Łączności Elektronicznej",
      description: "Przyjęto Dyrektywę (UE) 2018/1972, która ustanowiła ramy prawne obejmujące przekazywanie dokładnej lokalizacji osoby wykonującej połączenie alarmowe.",
      type: "prawo",
      credibility: "official",
      sourceIds: ["S8"],
      simulation: false
    },
    {
      id: "T-002",
      date: "2020-12-21",
      displayDate: "21.12.2020",
      title: "Termin przyjęcia i stosowania przepisów wdrażających",
      description: "Państwa członkowskie miały do tego dnia przyjąć, opublikować i stosować przepisy niezbędne do wykonania dyrektywy.",
      type: "prawo",
      credibility: "official",
      sourceIds: ["S8", "S3"],
      simulation: false
    },
    {
      id: "T-003",
      date: "2020-06-01",
      displayDate: "2020",
      title: "Przygotowanie pierwszych projektów PKE",
      description: "Minister Cyfryzacji przygotowywał projekty ustawy Prawo komunikacji elektronicznej wdrażające Europejski Kodeks Łączności Elektronicznej.",
      type: "decyzja",
      credibility: "independent",
      sourceIds: ["S3"],
      simulation: false
    },
    {
      id: "T-004",
      date: "2023-04-01",
      displayDate: "04.2023",
      title: "Wycofanie poprzednich projektów ustaw z Sejmu",
      description: "Poprzednie projekty ustaw zostały wycofane z Sejmu przez Radę Ministrów. NIK powiązała długotrwały proces legislacyjny i uzgodnienia międzyresortowe z utratą czasu możliwego do wykorzystania na wdrożenie AML.",
      type: "decyzja",
      credibility: "independent",
      sourceIds: ["S3"],
      simulation: false
    },
    {
      id: "T-005",
      date: "2024-03-06",
      displayDate: "06.03.2024",
      title: "Komunikat o rozpoczęciu prac i planie uruchomienia w 2027 r.",
      description: "Ministerstwo Cyfryzacji poinformowało o pracach nad usługą AML i wskazało plan uruchomienia w 2027 r.",
      type: "komunikat",
      credibility: "official",
      sourceIds: ["S5"],
      simulation: false
    },
    {
      id: "T-006",
      date: "2024-07-12",
      displayDate: "12.07.2024",
      title: "Uchwalenie Prawa komunikacji elektronicznej",
      description: "Sejm uchwalił ustawę Prawo komunikacji elektronicznej oraz przepisy ją wprowadzające.",
      type: "prawo",
      credibility: "official",
      sourceIds: ["S3", "S8"],
      simulation: false
    },
    {
      id: "T-007",
      date: "2024-09-10",
      displayDate: "10.09.2024",
      title: "Pozytywna opinia Komitetu Rady Ministrów ds. Cyfryzacji",
      description: "Projekt AML uzyskał pozytywną opinię Komitetu Rady Ministrów ds. Cyfryzacji.",
      type: "decyzja",
      credibility: "official",
      sourceIds: ["S2"],
      simulation: false
    },
    {
      id: "T-008",
      date: "2024-11-10",
      displayDate: "10.11.2024",
      title: "Wejście w życie zasadniczej części PKE",
      description: "Zasadnicza część przepisów Prawa komunikacji elektronicznej weszła w życie.",
      type: "prawo",
      credibility: "official",
      sourceIds: ["S3"],
      simulation: false
    },
    {
      id: "T-009",
      date: "2024-12-12",
      displayDate: "12.12.2024",
      title: "Porozumienie o dofinansowanie projektu",
      description: "UKE zawarł z Centrum Projektów Polska Cyfrowa porozumienie o dofinansowanie projektu realizowanego w partnerstwie z Ministerstwem Cyfryzacji.",
      type: "finansowanie",
      credibility: "official",
      sourceIds: ["S1", "S6"],
      simulation: false
    },
    {
      id: "T-010",
      date: "2025-04-01",
      displayDate: "04.2025",
      title: "Publikacja raportu kontrolnego NIK",
      description: "NIK opisała m.in. brak wdrożenia AML, długotrwały proces legislacyjny, podział odpowiedzialności i skalę opóźnienia względem wymogów unijnych.",
      type: "kontrola",
      credibility: "independent",
      sourceIds: ["S3", "S4"],
      simulation: false
    },
    {
      id: "T-011",
      date: "2026-05-25",
      displayDate: "25.05.2026",
      title: "CPPC nadal opisuje projekt jako wdrażany",
      description: "Materiał Funduszy Europejskich na Rozwój Cyfrowy potwierdza, że projekt pozostaje w realizacji, oraz przypomina jego cel i wartość.",
      type: "komunikat",
      credibility: "official",
      sourceIds: ["S7"],
      simulation: false
    },
    {
      id: "T-012",
      date: "2027-12-31",
      displayDate: "31.12.2027",
      title: "Oficjalny koniec okresu realizacji projektu",
      description: "Data wynika z oficjalnej karty projektu UKE. Jest to termin planowany, a nie potwierdzenie zakończenia wdrożenia.",
      type: "wdrożenie",
      credibility: "official",
      sourceIds: ["S1"],
      simulation: false,
      future: true
    }
  ],

  milestones: [
    {
      id: "M-001",
      name: "Projekt architektury rozwiązania",
      plannedDate: "2025-10-31",
      actualDate: "2025-10-31",
      status: "Zakończony",
      owner: "UKE",
      delayReason: "Brak — termin zgodny z symulowanym planem.",
      evidence: "Dane wymyślone na potrzeby PoC.",
      updatedAt: "2026-08-03",
      credibility: "simulation",
      simulation: true,
      sourceIds: []
    },
    {
      id: "M-002",
      name: "Wybór wykonawcy integracji",
      plannedDate: "2026-03-31",
      actualDate: "2026-06-30",
      status: "Opóźniony / zakończony",
      owner: "UKE",
      delayReason: "Symulowane wydłużenie postępowania i uzgodnień technicznych.",
      evidence: "Dane wymyślone na potrzeby PoC.",
      updatedAt: "2026-08-03",
      credibility: "simulation",
      simulation: true,
      sourceIds: []
    },
    {
      id: "M-003",
      name: "Integracja środowiska testowego PLI CBD",
      plannedDate: "2026-11-30",
      actualDate: null,
      status: "W toku",
      owner: "UKE / wykonawca integracji",
      delayReason: "Brak potwierdzonego opóźnienia — wpis demonstracyjny.",
      evidence: "Dane wymyślone na potrzeby PoC.",
      updatedAt: "2026-08-03",
      credibility: "simulation",
      simulation: true,
      sourceIds: []
    },
    {
      id: "M-004",
      name: "Pilotaż w dwóch CPR",
      plannedDate: "2027-03-31",
      actualDate: null,
      status: "Planowany",
      owner: "MSWiA / CPR / UKE",
      delayReason: "Nie dotyczy — termin przyszły w symulacji.",
      evidence: "Dane wymyślone na potrzeby PoC.",
      updatedAt: "2026-08-03",
      credibility: "simulation",
      simulation: true,
      sourceIds: []
    },
    {
      id: "M-005",
      name: "Testy z operatorami komórkowymi",
      plannedDate: "2027-06-30",
      actualDate: null,
      status: "Planowany",
      owner: "UKE / operatorzy telekomunikacyjni",
      delayReason: "Nie dotyczy — termin przyszły w symulacji.",
      evidence: "Dane wymyślone na potrzeby PoC.",
      updatedAt: "2026-08-03",
      credibility: "simulation",
      simulation: true,
      sourceIds: []
    },
    {
      id: "M-006",
      name: "Wdrożenie ogólnopolskie",
      plannedDate: "2027-12-31",
      actualDate: null,
      status: "Planowany",
      owner: "UKE / MC / MSWiA / operatorzy",
      delayReason: "Nie dotyczy — termin przyszły w symulacji.",
      evidence: "Data końcowa odpowiada oficjalnemu okresowi projektu, lecz sam kamień milowy i jego przypisanie są symulowane.",
      updatedAt: "2026-08-03",
      credibility: "simulation",
      simulation: true,
      sourceIds: ["S1"]
    }
  ],

  responsibilities: [
    {
      id: "R-001",
      institution: "Unia Europejska",
      role: "Ramy prawne",
      currentHolder: "Nie dotyczy — odpowiedzialność instytucjonalna",
      holderPeriod: "Nie dotyczy",
      scope: "Ustanowienie wymagań Europejskiego Kodeksu Łączności Elektronicznej, w tym dotyczących dostępności informacji o lokalizacji osoby wykonującej połączenie alarmowe.",
      legalBasis: "Dyrektywa (UE) 2018/1972, w szczególności art. 109 ust. 6 i art. 124 ust. 1.",
      decisions: ["Przyjęcie EKŁE", "Wyznaczenie terminu transpozycji i stosowania przepisów"],
      credibility: "official",
      sourceIds: ["S8"]
    },
    {
      id: "R-002",
      institution: "Ministerstwo Cyfryzacji",
      role: "Partner projektu i otoczenie legislacyjne",
      currentHolder: "Krzysztof Gawkowski — aktualny posiadacz roli Ministra Cyfryzacji",
      holderPeriod: "do uzupełnienia",
      scope: "Polityka cyfryzacyjna, partnerstwo w projekcie AML oraz działania dotyczące otoczenia legislacyjnego komunikacji elektronicznej.",
      legalBasis: "Dokumentacja projektu UKE, komunikaty MC i ustalenia NIK.",
      decisions: ["Przygotowanie i prowadzenie prac legislacyjnych", "Partnerstwo w projekcie AML", "Przedstawienie harmonogramu projektu do opiniowania"],
      credibility: "official",
      sourceIds: ["S1", "S2", "S3", "S10"]
    },
    {
      id: "R-003",
      institution: "Urząd Komunikacji Elektronicznej",
      role: "Beneficjent i właściciel warstwy PLI CBD / AML",
      currentHolder: "Przemysław Kuna — aktualny posiadacz roli Prezesa UKE",
      holderPeriod: "do uzupełnienia",
      scope: "Rozwój i rozbudowa Platformy Lokalizacyjno-Informacyjnej z Centralną Bazą Danych oraz wdrożenie warstwy AML.",
      legalBasis: "Prawo komunikacji elektronicznej, dokumentacja projektu i ustalenia NIK.",
      decisions: ["Zawarcie porozumienia o dofinansowanie", "Realizacja projektu i rozwój PLI CBD", "Koordynacja technicznej warstwy AML"],
      credibility: "official",
      sourceIds: ["S1", "S3", "S6", "S9"]
    },
    {
      id: "R-004",
      institution: "Ministerstwo Spraw Wewnętrznych i Administracji / CPR",
      role: "Organizacja systemu powiadamiania ratunkowego",
      currentHolder: "Marcin Kierwiński — aktualny posiadacz roli Ministra Spraw Wewnętrznych i Administracji",
      holderPeriod: "do uzupełnienia",
      scope: "Planowanie, organizacja, nadzór i koordynacja systemu powiadamiania ratunkowego oraz dostosowanie centrów powiadamiania ratunkowego do odbioru i prezentacji danych AML.",
      legalBasis: "Ustawa o systemie powiadamiania ratunkowego oraz ustalenia raportu NIK.",
      decisions: ["Dostosowanie ST CPR i interfejsów", "Organizacja pilotaży i odbioru danych AML", "Koordynacja działania CPR"],
      credibility: "official",
      sourceIds: ["S3", "S11"]
    },
    {
      id: "R-005",
      institution: "Operatorzy telekomunikacyjni i producenci systemów mobilnych",
      role: "Przekazywanie danych lokalizacyjnych",
      currentHolder: "Wiele podmiotów — brak jednej osoby pełniącej rolę",
      holderPeriod: "Nie dotyczy",
      scope: "Techniczny udział w generowaniu i przekazywaniu informacji lokalizacyjnych po zainicjowaniu kontaktu z numerem alarmowym.",
      legalBasis: "Prawo komunikacji elektronicznej i wymagania techniczne systemu AML.",
      decisions: ["Integracja sieci i urządzeń", "Testy interoperacyjności", "Przekazywanie danych do infrastruktury państwowej"],
      credibility: "official",
      sourceIds: ["S1", "S3"]
    },
    {
      id: "R-006",
      institution: "Służby ratunkowe",
      role: "Operacyjne wykorzystanie danych",
      currentHolder: "Wiele formacji i jednostek — brak jednej osoby pełniącej rolę",
      holderPeriod: "Nie dotyczy",
      scope: "Wykorzystanie przekazanej lokalizacji do szybszego dotarcia do osoby potrzebującej pomocy.",
      legalBasis: "Przepisy dotyczące systemu powiadamiania ratunkowego i dokumentacja projektu.",
      decisions: ["Odbiór zgłoszenia", "Dysponowanie właściwych zasobów ratowniczych", "Operacyjne wykorzystanie lokalizacji"],
      credibility: "official",
      sourceIds: ["S1", "S3"]
    }
  ],

  questions: [
    {
      id: "Q-001",
      addressee: "Urząd Komunikacji Elektronicznej",
      text: "Proszę udostępnić aktualny harmonogram projektu z kamieniami milowymi, właścicielami i stanem realizacji.",
      sentDate: "2026-07-20",
      statutoryDeadline: "2026-08-09",
      status: "Wysłane",
      response: "Brak odpowiedzi na dzień danych PoC.",
      completeness: 0,
      sourceIds: [],
      credibility: "simulation",
      simulation: true
    },
    {
      id: "Q-002",
      addressee: "Ministerstwo Cyfryzacji",
      text: "Dlaczego przyjęto 42-miesięczny harmonogram i jakie warianty krótszego wdrożenia analizowano?",
      sentDate: "2026-07-20",
      statutoryDeadline: "2026-08-09",
      status: "Częściowa odpowiedź",
      response: "Symulowana odpowiedź: urząd wskazał złożoność projektu, automatyczne działanie, szeroki zakres integracji i testów, lecz nie podał analizy wariantów krótszego terminu.",
      completeness: 45,
      sourceIds: ["S3"],
      credibility: "simulation",
      simulation: true
    },
    {
      id: "Q-003",
      addressee: "Urząd Komunikacji Elektronicznej",
      text: "Czy podpisano umowę z głównym wykonawcą systemu? Jeśli tak, kiedy, z kim i za jaką kwotę?",
      sentDate: "2026-07-25",
      statutoryDeadline: "2026-08-14",
      status: "Oczekuje na odpowiedź",
      response: "Brak odpowiedzi na dzień danych PoC.",
      completeness: 0,
      sourceIds: [],
      credibility: "simulation",
      simulation: true
    },
    {
      id: "Q-004",
      addressee: "Ministerstwo Spraw Wewnętrznych i Administracji",
      text: "Jakie warunki muszą zostać spełnione, aby MSWiA rozpoczęło dostosowanie wszystkich CPR?",
      sentDate: null,
      statutoryDeadline: null,
      status: "Przygotowane",
      response: "Pytanie nie zostało wysłane w symulacji.",
      completeness: 0,
      sourceIds: [],
      credibility: "simulation",
      simulation: true
    },
    {
      id: "Q-005",
      addressee: "Urząd Komunikacji Elektronicznej",
      text: "Jakie są aktualne ryzyka niedotrzymania terminu 31.12.2027?",
      sentDate: "2026-07-28",
      statutoryDeadline: "2026-08-17",
      status: "Oczekuje na odpowiedź",
      response: "Brak odpowiedzi na dzień danych PoC.",
      completeness: 0,
      sourceIds: [],
      credibility: "simulation",
      simulation: true
    },
    {
      id: "Q-006",
      addressee: "Ministerstwo Cyfryzacji",
      text: "Z czego wynika różnica między publicznymi szacunkami 67 i 28 uratowanych osób rocznie? Proszę podać źródła pierwotne, założenia i metodologię obu wyliczeń.",
      sentDate: null,
      statutoryDeadline: null,
      status: "Przygotowane",
      response: "Pytanie nie zostało wysłane w symulacji.",
      completeness: 0,
      sourceIds: ["S5", "S12"],
      credibility: "simulation",
      simulation: true
    }
  ],

  risks: [
    {
      id: "O-001",
      title: "Długotrwały proces legislacyjny i uzgodnienia międzyresortowe",
      description: "NIK wskazała, że w latach 2020–2024 Polska straciła prawie cztery lata, które mogły zostać wykorzystane na wdrożenie AML.",
      classification: "potwierdzona dokumentem",
      impact: "wysoki",
      credibility: "independent",
      sourceIds: ["S3"],
      simulation: false
    },
    {
      id: "O-002",
      title: "Złożoność integracji i testów",
      description: "Ministerstwo Cyfryzacji wskazało złożoność systemu teleinformatycznego, automatyczne działanie bez aplikacji oraz szeroki zakres integracji i testów jako uzasadnienie 42-miesięcznego harmonogramu.",
      classification: "oficjalnie deklarowana",
      impact: "wysoki",
      credibility: "official",
      sourceIds: ["S3"],
      simulation: false
    },
    {
      id: "RISK-001",
      title: "Opóźnienie integracji z systemami operatorów",
      description: "Hipotetyczne ryzyko użyte do demonstracji rejestru ryzyk. Brak potwierdzenia w źródłach PoC.",
      classification: "symulacja PoC",
      impact: "wysoki",
      credibility: "simulation",
      sourceIds: [],
      simulation: true
    },
    {
      id: "RISK-002",
      title: "Brak publicznego harmonogramu szczegółowego",
      description: "W tym PoC przyjęto jako symulowane ryzyko, że brak publicznego planu etapów utrudnia zewnętrzne monitorowanie projektu.",
      classification: "symulacja PoC",
      impact: "średni",
      credibility: "simulation",
      sourceIds: [],
      simulation: true
    },
    {
      id: "RISK-003",
      title: "Zależność prac MSWiA od dokumentacji technicznej UKE",
      description: "Symulowana zależność projektowa. Nie jest przedstawiana jako potwierdzony stan faktyczny.",
      classification: "symulacja PoC",
      impact: "wysoki",
      credibility: "simulation",
      sourceIds: [],
      simulation: true
    },
    {
      id: "RISK-004",
      title: "Ryzyko przesunięcia testów bezpieczeństwa",
      description: "Symulowane ryzyko harmonogramowe służące pokazaniu sposobu klasyfikacji hipotez.",
      classification: "symulacja PoC",
      impact: "średni",
      credibility: "simulation",
      sourceIds: [],
      simulation: true
    },
    {
      id: "RISK-005",
      title: "Brak publicznych mierników postępu miesięcznego",
      description: "Symulowane ryzyko przejrzystości projektu. Brak potwierdzonego zestawu miesięcznych KPI w materiałach użytych w PoC.",
      classification: "symulacja PoC",
      impact: "średni",
      credibility: "simulation",
      sourceIds: [],
      simulation: true
    }
  ],

  claims: [
    {
      id: "C-001",
      text: "Oficjalny okres realizacji projektu AML trwa od 01.07.2024 r. do 31.12.2027 r.",
      credibility: "official",
      sourceIds: ["S1"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-002",
      text: "Całkowita wartość projektu wynosi 32 673 112,00 zł, w tym 26 043 737,57 zł dofinansowania UE i 6 629 374,43 zł współfinansowania krajowego.",
      credibility: "official",
      sourceIds: ["S1", "S7"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-003",
      text: "AML przekazuje lokalizację osoby kontaktującej się z numerem alarmowym z wykorzystaniem danych urządzenia końcowego, np. GPS/GNSS.",
      credibility: "official",
      sourceIds: ["S1", "S3", "S5"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-004",
      text: "Państwa członkowskie miały przyjąć i stosować przepisy wdrażające EKŁE od 21.12.2020 r.",
      credibility: "official",
      sourceIds: ["S8", "S3"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-005",
      text: "NIK oceniła, że długotrwałe uzgodnienia legislacyjne w latach 2020–2024 oznaczały utratę prawie czterech lat możliwych do wykorzystania na wdrożenie AML.",
      credibility: "independent",
      sourceIds: ["S3", "S4"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-006",
      text: "NIK oceniła, że uruchomienie AML w 2027 r. oznacza siedmioletnie opóźnienie względem unijnych wymogów.",
      credibility: "independent",
      sourceIds: ["S3", "S4"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-007",
      text: "We wrześniu 2024 r. AML działał w 26 państwach UE oraz w Islandii i Norwegii, a Polska była jedynym państwem UE bez tej technologii.",
      credibility: "independent",
      sourceIds: ["S3"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-008",
      text: "Ministerstwo Cyfryzacji uznało 42-miesięczny okres realizacji za adekwatny ze względu na złożoność, automatyczne działanie, integracje i testy.",
      credibility: "independent",
      sourceIds: ["S3"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-009",
      text: "Materiał Ministerstwa Cyfryzacji z 06.03.2024 r. podawał szacunek 67 uratowanych osób rocznie w Polsce.",
      credibility: "official",
      sourceIds: ["S5"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: "Publikacja medialna S12 podaje 28 osób rocznie i 275 przypadków ograniczenia poważnych obrażeń.",
      simulation: false
    },
    {
      id: "C-010",
      text: "Publikacja Zero.pl z 03.08.2026 r. podała, z powołaniem na dane Komisji Europejskiej, szacunek 28 uratowanych osób i 275 przypadków ograniczenia poważnych obrażeń rocznie.",
      credibility: "media",
      sourceIds: ["S12"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: "Oficjalny materiał S5 podaje 67 uratowanych osób rocznie. Metodologia obu wartości wymaga wyjaśnienia.",
      simulation: false
    },
    {
      id: "C-011",
      text: "Szczegółowy publiczny harmonogram wykonawczy nie został odnaleziony w zestawie źródeł wykorzystanych do tego PoC.",
      credibility: "analysis",
      sourceIds: ["S1", "S2", "S5", "S6", "S7"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: "To wniosek ograniczony do przeanalizowanego zestawu źródeł, a nie dowód, że taki dokument nie istnieje.",
      simulation: false
    },
    {
      id: "C-013",
      text: "Według NIK 21 analizowanych państw europejskich uruchomiło AML między 2014 a 2020 r.",
      credibility: "independent",
      sourceIds: ["S3"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-014",
      text: "Oficjalne materiały wskazują dokładność AML do około 5 metrów na zewnątrz i średnio około 25 metrów w budynkach.",
      credibility: "official",
      sourceIds: ["S5"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-015",
      text: "Lokalizacja oparta głównie na danych sieci operatora i stacji BTS może oznaczać błąd od setek metrów do kilku kilometrów.",
      credibility: "independent",
      sourceIds: ["S3", "S4"],
      verifiedAt: "2026-08-03",
      verifiedBy: "Redakcja PoC",
      conflictingData: null,
      simulation: false
    },
    {
      id: "C-012",
      text: "Postęp wykonawczy projektu wynosi 48%.",
      credibility: "simulation",
      sourceIds: [],
      verifiedAt: "2026-08-03",
      verifiedBy: "Generator danych PoC",
      conflictingData: "Wartość jest całkowicie symulowana i nie opisuje rzeczywistego postępu.",
      simulation: true
    }
  ],

  conflicts: [
    {
      id: "CONFLICT-001",
      title: "Sprzeczne dane wymagające wyjaśnienia",
      statementA: "67 uratowanych osób rocznie w Polsce",
      sourceA: "S5",
      statementB: "28 uratowanych osób rocznie oraz 275 przypadków ograniczenia poważnych obrażeń",
      sourceB: "S12",
      explanation: "Źródła podają różne wartości i nie przedstawiają w jednym miejscu porównywalnej metodologii. Portal nie rozstrzyga, która liczba jest poprawna.",
      controlQuestionId: "Q-006"
    }
  ],

  changeHistory: [
    {
      date: "2026-07-20",
      title: "Dodano pytania Q-001 i Q-002",
      description: "Wpis demonstracyjny pokazujący historię pracy redakcyjnej.",
      credibility: "simulation",
      simulation: true
    },
    {
      date: "2026-07-25",
      title: "Dodano mapę odpowiedzialności",
      description: "Wpis demonstracyjny pokazujący śledzenie zmian w modelu odpowiedzialności.",
      credibility: "simulation",
      simulation: true
    },
    {
      date: "2026-08-03",
      title: "Dodano rozbieżność szacunków 67 vs 28",
      description: "Wpis demonstracyjny pokazujący ujawnianie sprzeczności między źródłami.",
      credibility: "simulation",
      simulation: true
    }
  ],

  methodology: {
    principles: [
      {
        title: "Portal nie ustala winy prawnej",
        text: "Rejestr pokazuje harmonogram, decyzje, formalne role i ustalenia źródeł. Nie zastępuje sądu, prokuratury ani organu kontroli."
      },
      {
        title: "Odpowiedzialność roli nie jest automatycznie winą osoby",
        text: "Aktualny kierownik instytucji jest prezentowany jako posiadacz roli. Nie odpowiada automatycznie za decyzje poprzedników ani za cały historyczny okres projektu."
      },
      {
        title: "Fakty są oddzielane od opinii",
        text: "Każdy element otrzymuje oznaczenie wiarygodności. Analiza fundacji, relacja medialna i symulacja nie są prezentowane jako ustalenia urzędowe."
      },
      {
        title: "Brak dokumentu nie przesądza o zaniedbaniu",
        text: "Informacja „brak danych” oznacza jedynie, że dokumentu nie ma w przeanalizowanym zestawie lub nie został publicznie odnaleziony."
      },
      {
        title: "Urząd ma prawo przedstawić stanowisko",
        text: "Model przewiduje publikację odpowiedzi urzędu w pełnym kontekście oraz ocenę kompletności odpowiedzi z uzasadnieniem."
      },
      {
        title: "Symulacje PoC są jawne",
        text: "Kamienie milowe, pytania, część statusów i procent postępu w tej demonstracji są fikcyjne. Każdy taki element ma fioletowe oznaczenie."
      }
    ],
    workflow: [
      "Identyfikacja projektu i formalnych terminów.",
      "Zebranie źródeł pierwotnych i raportów kontrolnych.",
      "Rozbicie projektu na twierdzenia możliwe do osobnej weryfikacji.",
      "Przypisanie źródeł i poziomu wiarygodności do każdego twierdzenia.",
      "Wskazanie luk, sprzeczności i pytań kontrolnych.",
      "Publikacja historii zmian i stanowisk instytucji."
    ]
  }
};
