/**
 * Interface text for each language. Page content (jobs, projects, …) lives in
 * content.ts (English) and content.de.ts (German).
 *
 * `de` is typed as `Dict`, so the build fails if a German string is missing.
 */
import { content as enContent, type Content, type IllustrationName } from "./content";
import { content as deContent } from "./content.de";

export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];

/** Where each language lives. English stays at the root so old links keep working. */
export const paths: Record<Locale, string> = { en: "/", de: "/de" };

const en = {
  meta: {
    title: "Devansh Kumar — DevOps & agentic AI engineer",
    description:
      "Devansh Kumar builds agentic AI applications with LangGraph and MCP, and automates infrastructure with CI/CD, Terraform, OpenTofu and Ansible. DevOps engineer at Capgemini in Frankfurt.",
    ogLocale: "en_US",
  },
  header: {
    skip: "Skip to content",
    home: "Devansh Kumar, back to top",
    nav: "Sections",
    menu: "Menu",
    close: "Close",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    dark: "Dark",
    light: "Light",
    theme: "Theme",
    switchLanguage: "Diese Seite auf Deutsch",
  },
  sections: {
    work: "Work",
    projects: "Projects",
    toolbox: "Toolbox",
    education: "Education",
    contact: "Contact",
  },
  hero: {
    label: "Introduction",
    glance: "At a glance",
    now: "Now",
    currentlyOn: "Currently on",
    degree: "Degree",
    languages: "Languages",
    since: "since",
    figure: "Fig. 1",
    portraitAlt: "Portrait of Devansh Kumar in a navy blazer and light blue shirt, smiling",
    getInTouch: "Get in touch",
    seeProjects: "See the projects",
  },
  work: {
    note: (employers: number, from: string, to: string) => `${employers} employers · ${from}–${to}`,
    today: "Today",
    todayShort: "today",
    current: "Current",
    months: (m: number) => `${m} months`,
    years: (y: number) => `${y} ${y === 1 ? "year" : "years"}`,
    yearsMonths: (y: number, m: number) => `${y} yr ${m} mo`,
    assignments: (n: number) => `${n} assignments`,
    tools: "Tools",
    more: (n: number) => `+ ${n} more`,
    fewer: "− Show fewer",
  },
  projects: {
    note: (n: number) => `${n} builds · code on GitHub`,
    figure: "Fig.",
    schematic: "Schematic",
    recording: "Recording",
    code: "Code",
    codeSr: (title: string) => ` for ${title} on GitHub`,
    live: "Live demo",
    liveShort: "Live",
    liveSr: (title: string) => ` of ${title}`,
    walkthrough: (title: string) => `${title} walkthrough`,
    earlier: "Earlier builds",
    everythingElse: "Everything else is on GitHub",
  },
  toolbox: {
    note: (n: number) => `${n} tools and methods`,
  },
  contact: {
    /** *word* is set in italics. */
    heading: "Say *hallo*",
    email: "Email",
    write: "Write an email",
    subject: "Hello from your portfolio",
    copy: "Copy address",
    copied: "Copied ✓",
    resume: "Résumé",
  },
  footer: {
    setIn: "Set in Instrument Serif, Schibsted Grotesk & JetBrains Mono",
    top: "Back to top ↑",
  },
  illustrations: {
    agents:
      "Drawing of a LangGraph workflow: a Jira ticket feeds three agents for requirements, test generation and gap analysis, each followed by a human checkpoint, with a review panel paused for approval.",
    pipeline:
      "Drawing of a delivery pipeline: GitHub Actions tests on x86 and ARM64, Jenkins in Docker on a Raspberry Pi deploys the artifact, and an Azure Function reports to Application Insights.",
    chat: "Drawing of a chat where a German message is shown translated into English, a reply marked read, and someone typing.",
    kanban:
      "Drawing of a Kanban board with To do, In progress and Done columns, one ticket being dragged and a small velocity chart.",
    realestate:
      "Drawing of a city map with price pins, filter chips for rent in Frankfurt, and a highlighted 3-room flat listing.",
    api: "Drawing of a REST endpoint list, the layered Spring Boot architecture, and a terminal showing a 200 OK JSON response.",
  } satisfies Record<IllustrationName, string>,
};

export type Dict = typeof en;

const de: Dict = {
  meta: {
    title: "Devansh Kumar — DevOps & Agentic AI Engineer",
    description:
      "Devansh Kumar entwickelt agentische KI-Anwendungen mit LangGraph und MCP und automatisiert Infrastruktur mit CI/CD, Terraform, OpenTofu und Ansible. DevOps Engineer bei Capgemini in Frankfurt.",
    ogLocale: "de_DE",
  },
  header: {
    skip: "Zum Inhalt springen",
    home: "Devansh Kumar, zurück nach oben",
    nav: "Abschnitte",
    menu: "Menü",
    close: "Schließen",
    toDark: "Zum dunklen Modus wechseln",
    toLight: "Zum hellen Modus wechseln",
    dark: "Dunkel",
    light: "Hell",
    theme: "Farbschema",
    switchLanguage: "This page in English",
  },
  sections: {
    work: "Erfahrung",
    projects: "Projekte",
    toolbox: "Werkzeuge",
    education: "Ausbildung",
    contact: "Kontakt",
  },
  hero: {
    label: "Einleitung",
    glance: "Auf einen Blick",
    now: "Aktuell",
    currentlyOn: "Aktuelle Rollen",
    degree: "Abschluss",
    languages: "Sprachen",
    since: "seit",
    figure: "Abb. 1",
    portraitAlt: "Porträt von Devansh Kumar in dunkelblauem Sakko und hellblauem Hemd, lächelnd",
    getInTouch: "Kontakt aufnehmen",
    seeProjects: "Zu den Projekten",
  },
  work: {
    note: (employers: number, from: string, to: string) => `${employers} Arbeitgeber · ${from}–${to}`,
    today: "heute",
    todayShort: "heute",
    current: "Aktuell",
    months: (m: number) => `${m} Monate`,
    years: (y: number) => `${y} ${y === 1 ? "Jahr" : "Jahre"}`,
    yearsMonths: (y: number, m: number) => `${y} J. ${m} M.`,
    assignments: (n: number) => `${n} Projekte`,
    tools: "Tools",
    more: (n: number) => `+ ${n} weitere`,
    fewer: "− Weniger anzeigen",
  },
  projects: {
    note: (n: number) => `${n} Projekte · Code auf GitHub`,
    figure: "Abb.",
    schematic: "Schema",
    recording: "Aufnahme",
    code: "Code",
    codeSr: (title: string) => ` von ${title} auf GitHub`,
    live: "Live-Demo",
    liveShort: "Live",
    liveSr: (title: string) => ` von ${title}`,
    walkthrough: (title: string) => `${title} im Überblick`,
    earlier: "Frühere Projekte",
    everythingElse: "Alles Weitere auf GitHub",
  },
  toolbox: {
    note: (n: number) => `${n} Tools und Methoden`,
  },
  contact: {
    heading: "*Hallo* sagen",
    email: "E-Mail",
    write: "E-Mail schreiben",
    subject: "Nachricht über das Portfolio",
    copy: "Adresse kopieren",
    copied: "Kopiert ✓",
    resume: "Lebenslauf",
  },
  footer: {
    setIn: "Gesetzt in Instrument Serif, Schibsted Grotesk & JetBrains Mono",
    top: "Nach oben ↑",
  },
  illustrations: {
    agents:
      "Zeichnung eines LangGraph-Workflows: Ein Jira-Ticket geht an drei Agenten für Anforderungen, Testgenerierung und Lückenanalyse, nach jedem folgt ein menschlicher Checkpoint; ein Review-Panel wartet auf Freigabe.",
    pipeline:
      "Zeichnung einer Delivery-Pipeline: GitHub Actions testet auf x86 und ARM64, Jenkins in Docker auf einem Raspberry Pi deployt das Artefakt, und eine Azure Function meldet an Application Insights.",
    chat: "Zeichnung eines Chats, in dem eine deutsche Nachricht ins Englische übersetzt angezeigt wird, eine Antwort als gelesen markiert ist und jemand tippt.",
    kanban:
      "Zeichnung eines Kanban-Boards mit den Spalten To do, In progress und Done, einem gerade verschobenen Ticket und einem kleinen Velocity-Diagramm.",
    realestate:
      "Zeichnung eines Stadtplans mit Preis-Pins, Filtern für Mietwohnungen in Frankfurt und einem hervorgehobenen 3-Zimmer-Inserat.",
    api: "Zeichnung einer REST-Endpunktliste, der Schichtenarchitektur in Spring Boot und eines Terminals mit einer 200-OK-JSON-Antwort.",
  },
};

const dictionaries: Record<Locale, Dict> = { en, de };
const contents: Record<Locale, Content> = { en: enContent, de: deContent };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

export function getContent(locale: Locale): Content {
  return contents[locale];
}
