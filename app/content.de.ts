/**
 * German text for the page. Only words live here: dates, links, tools and
 * stacks come from content.ts, so the two languages can't drift apart.
 *
 * Every entry is matched to its English original by a key (company, start
 * date, slug, …). If you add something to content.ts and forget it here,
 * the build stops and tells you what's missing.
 */
import {
  content as en,
  type Assignment,
  type Content,
  type EarlierProject,
  type EducationItem,
  type Project,
  type Role,
  type ToolGroup,
} from "./content";

function merge<T>(items: T[], key: (item: T) => string, text: Record<string, Partial<T>>, what: string): T[] {
  return items.map((item) => {
    const k = key(item);
    const t = text[k];
    if (!t) throw new Error(`content.de.ts: German text missing for ${what} "${k}".`);
    return { ...item, ...t };
  });
}

const profile: Content["profile"] = {
  ...en.profile,
  role: "DevOps & Agentic AI Engineer",
  status: "DevOps Engineer bei Capgemini",
  focus: ["Agentic AI", "Infrastructure as Code", "Testautomatisierung"],
  headline: "Ich baue *agentische KI*-Anwendungen und automatisiere die *Infrastruktur*, auf der sie laufen.",
  intro:
    "DevOps Engineer bei Capgemini (Sogeti) in Frankfurt. Aktuell heißt das: eine Multi-Agenten-App für Requirements- und Test-Engineering auf Basis von LangGraph und MCP – und eine Testplattform auf STACKIT, die nachweist, dass Infrastructure as Code funktioniert, von OpenTofu bis Ansible. Davor: CI/CD-Pipelines mit GitHub Actions, Jenkins und Terraform auf Azure.",
  contactNote:
    "Lust auf ein Gespräch über Agenten, Pipelines oder Infrastructure as Code? Ich freue mich über eine Nachricht – auf Deutsch oder Englisch.",
};

/** Keyed by company. Job titles stay in English, as they do on most German CVs. */
const roles: Record<string, Partial<Role>> = {
  Capgemini: {},
  "Frankfurt UAS": {
    summary:
      "Einen mehrsprachigen Echtzeit-Chat mit automatischer Übersetzung und LLM-Integration entwickelt – vom Backend bis zum Frontend.",
    points: [
      "Übersetzungspipeline auf Basis der DeepL-API aufgebaut, mit LLMs (Gemini, Llama) für bessere Übersetzungsqualität.",
      "Echtzeit-Messaging mit Socket.IO umgesetzt: Einzel- und Gruppenchats, Online-Status, Lesebestätigungen und Löschen von Nachrichten.",
      "Umschalter zwischen Original- und übersetzter Nachricht ergänzt.",
      "Node.js/Express-Backend mit REST-Endpunkten und WebSocket-Handling entwickelt, Chats und Metadaten in MongoDB gespeichert.",
      "Authentifizierung, Registrierung, Kontaktverwaltung und Gruppenadministration implementiert.",
      "Firebase Storage für Datei-Uploads und Avatare genutzt, Frontend mit React und Tailwind CSS gebaut.",
    ],
  },
  KfW: {
    kind: "Praktikum & Werkstudententätigkeit",
    summary: "Sichere REST-APIs als Ersatz für Logic Apps entwickelt, Anwendungen getestet und SharePoint automatisiert.",
    points: [
      "Vollständige REST-API in C# mit JWT-Authentifizierung, vollem CRUD und optimierter Service-Schicht entworfen und entwickelt.",
      "PowerShell-Skripte zur Automatisierung von SharePoint-Prozessen und Dateioperationen geschrieben, etwa Datensynchronisation und Verschlüsselung.",
      "Asynchronität und Paging eingesetzt, damit große Datenmengen performant bleiben.",
      "HP-ALM-Testfälle für die Release-Vorbereitung erstellt und durchgeführt.",
      "Anforderungen mit Fachbereichen erhoben und in technische Lösungen übersetzt.",
      "Frontend-Bugs behoben, mit Unit-Tests abgesichert und Code-Reviews durchgeführt.",
      "Architektur und Testprozesse für Nachvollziehbarkeit und Release-Qualität dokumentiert.",
    ],
  },
  TCS: {
    kind: "Werkstudententätigkeit",
    summary: "Windows- und Linux-Systeme betreut und IT-Support-Tickets gelöst.",
    points: [
      "Hard- und Software installiert, konfiguriert und gewartet, einschließlich Betriebssystemen, Netzwerken und Peripherie.",
      "Technische Probleme diagnostiziert und gelöst sowie Supportanfragen bearbeitet.",
      "Mitarbeitende bei IT-Fragen beraten.",
    ],
  },
};

/** Keyed by "company start-date". */
const assignments: Record<string, Partial<Assignment>> = {
  "Capgemini 09/2026": {
    summary:
      "Eine KI-gestützte Anwendung für Requirements- und Test-Engineering: Multi-Agenten-Orchestrierung, Jira-Integration und automatische Rückverfolgbarkeit von Anforderungen zu Tests.",
    points: [
      "Multi-Agenten-Architektur mit LangChain und LangGraph entworfen, LLMs über OpenRouter angebunden.",
      "Spezialisierte Agenten für Requirements-Verfeinerung, Akzeptanzkriterien, Testfallgenerierung und Testabdeckungsanalyse entwickelt.",
      "Agentische Workflows mit gemeinsamem State, bedingtem Routing und iterativen Verfeinerungsschleifen orchestriert.",
      "Human-in-the-Loop-Freigaben für KI-generierte Artefakte und für jede Änderung, die nach Jira zurückgeschrieben wird.",
      "Jira über den offiziellen Atlassian-MCP-Server angebunden, per Streamable HTTP mit API-Token-Authentifizierung.",
      "Python/FastAPI-Backend mit REST-Endpunkten und strukturierten KI-Ausgaben über Pydantic entwickelt.",
      "React-Frontend für Jira-Backlog, Agenten-Interaktionen und Requirements-to-Test-Traceability gebaut.",
      "Agenten-State, Gesprächsverläufe und generierte Artefakte in PostgreSQL persistiert.",
      "Anwendung mit Docker containerisiert, für konsistente Deployments in allen Umgebungen.",
    ],
  },
  "Capgemini 04/2026": {
    area: "Öffentlicher Sektor",
    summary:
      "Aufbau und Betrieb einer Testplattform auf STACKIT, die Infrastrukturautomatisierung validiert – von der Provisionierung von Linux- und Windows-VMs bis zum Nachweis, dass sie nach dem Deployment wie konfiguriert funktionieren.",
    points: [
      "Testplattform end-to-end aufgesetzt: Cloud-Umgebung, GitLab-Repositories und getrennte Umgebungen für Entwicklung, Test und Produktion.",
      "Ubuntu-, Rocky-Linux-, RHEL- und Windows-VMs mit OpenTofu provisioniert, inklusive Netzwerkschnittstellen, privater IPs und Security Groups.",
      "Unit-Tests für OpenTofu- und Terraform-Module sowie Molecule-Tests für gemeinsam genutzte Ansible-Rollen geschrieben.",
      "VMs nach der Provisionierung validiert: Anbindung an Patch-Management (Foreman, WSUS) und NTP sowie korrekt eingebundener Block Storage vor und nach einem Neustart.",
      "Privileged Access Management getestet, indem die effektiven Berechtigungen jedes Nutzers mit den bei der Provisionierung konfigurierten Rechten verglichen wurden.",
      "Releases einer internen Ansible-Collection unter Linux und Windows ausgerollt und validiert; geprüft, dass Security- und Observability-Agenten Ereignisse protokollieren und Scans ausführen.",
      "Endpoint-Security-Agenten auf CPU, Arbeitsspeicher und Festplatte gebenchmarkt, auch während vollständiger Malware-Scans mit unterschiedlichen Richtlinien.",
      "Mit dem Monitoring-Team verifiziert, dass der OpenTelemetry Collector funktioniert und Telemetrie in Grafana ankommt.",
      "Fehlgeschlagene Ansible-Rolleninstallationen (Firewalls, Zertifikate, Agenten) auf ihre Ursachen zurückgeführt und Fixes mit den Code-Ownern geteilt.",
      "Plattformweite Teststrategie für IaC, CI/CD, Monitoring, Neustart-Resilienz, Security und VM-Performance mitgestaltet.",
      "Testläufe, Release-Rollouts und Workarounds für künftiges Troubleshooting dokumentiert.",
    ],
  },
  "Capgemini 02/2026": {
    summary: "Ein Teamprojekt zum Aufbau einer CI/CD-Pipeline mit starkem Fokus auf Infrastructure as Code.",
    points: [
      "CI/CD-Pipeline im agilen Team mit Docker, Jenkins, Azure Functions und einem Raspberry Pi aufgebaut.",
      "CI in GitHub Actions bei jedem Commit: Unit-Tests, Bruno-API-Tests, Schwachstellen-Audits der Abhängigkeiten und Paketierung der Artefakte.",
      "Resource Group, Storage Account und Function App mit Terraform als Teil der Jenkins-CD-Pipeline provisioniert.",
      "Observability mit Azure Application Insights und zentralisierten Container-Logs verbessert.",
    ],
  },
};

const experience: Role[] = merge(en.experience, (r) => r.company, roles, "role").map((role) =>
  role.assignments
    ? {
        ...role,
        assignments: merge(role.assignments, (a) => `${role.company} ${a.start}`, assignments, "assignment"),
      }
    : role,
);

/** Keyed by slug. */
const projectText: Record<string, Partial<Project>> = {
  "ai-tracer": {
    status: "In Arbeit",
    lede: "Multi-Agenten-Requirements- und Test-Engineering für Jira – jeder Schritt wird von einem Menschen freigegeben.",
    description:
      "Liest Tickets über den Atlassian-MCP-Server aus Jira und lässt drei Agenten in einem LangGraph-Workflow arbeiten: Einer verfeinert Anforderungen und Akzeptanzkriterien, einer schreibt darauf abgestimmte manuelle Testfälle, einer sucht nach Lücken. Nach jedem Schritt pausiert der Graph für ein Review und geht bei Feedback zurück.",
    features: [
      "LangGraph-State-Graph mit bedingtem Routing und Überarbeitungsschleifen",
      "Human-in-the-Loop-Interrupts: freigeben, überarbeiten oder ablehnen in jeder Phase",
      "Lückenanalyse, die Arbeit an den Requirements- oder Test-Agenten zurückgibt",
      "Jira über den Atlassian-MCP-Server per Streamable HTTP",
      "Strukturierte Agenten-Ausgaben mit Pydantic, Modelle über OpenRouter",
    ],
    caption: "Drei Agenten, drei menschliche Checkpoints",
  },
  pokedelivery: {
    kicker: "CI/CD · Teamprojekt",
    lede: "Eine kleine Serverless-API mit kompletter Delivery-Pipeline drumherum – von ARM64-CI bis zum Jenkins-Deployment auf Azure.",
    description:
      "Im Team während eines DevOps-Bootcamps entstanden. Die Azure Function sucht ein Pokémon und sein Lieblingssushi heraus; die eigentliche Arbeit steckt drumherum: CI auf zwei Architekturen, Jenkins in Docker auf einem Raspberry Pi, rollenbasierter Zugriff und ein überwachtes Deployment.",
    features: [
      "GitHub-Actions-Matrix auf x86- und ARM64-Runnern",
      "Unit-Tests, Bruno-API-Tests und npm audit bei jedem Push",
      "Jenkins-Controller und -Agents in Docker, als Code konfiguriert",
      "Rollenbasierter Jenkins-Zugriff: Manager lesen, Entwickler administrieren",
      "CD nach Azure Functions mit angebundenem Application Insights",
    ],
    caption: "Pushen, doppelt testen, einmal deployen",
  },
  "multilingual-chat": {
    title: "Mehrsprachiger Chat",
    kicker: "LLM-Übersetzung",
    lede: "Ein Echtzeit-Chat, der jede Nachricht beim Eintreffen in die Sprache der Lesenden übersetzt.",
    description:
      "Erkennt die Sprache jeder Nachricht und übersetzt sie mit DeepL, unterstützt durch LLMs für bessere Ergebnisse. Das Original ist nur einen Tipp entfernt. Mit Einzel- und Gruppenchats, Dateiaustausch und Lesebestätigungen.",
    features: [
      "Übersetzungspipeline auf DeepL mit Gemini und Llama",
      "WebSocket-Messaging mit Socket.IO",
      "Direkt- und Gruppenchats mit Admin-Funktionen",
      "Dateiaustausch und Lesebestätigungen",
      "Online-Status und Tipp-Indikatoren",
    ],
    caption: "Auf Deutsch geschrieben, auf Englisch gelesen",
  },
};

/** Keyed by the English title. */
const earlierText: Record<string, Partial<EarlierProject>> = {
  ProjectFlow: { summary: "Kanban und Projektmanagement mit rollenbasiertem Zugriff und Diagrammen." },
  "Real Estate Platform": {
    title: "Immobilienplattform",
    summary: "Immobilienmarktplatz mit Suche, Filtern, Foto-Uploads und OAuth-Login.",
  },
  "Blogging API": {
    summary: "REST-API mit Schichtenarchitektur für Beiträge und Kommentare, inklusive Validierung und Fehlerbehandlung.",
  },
};

/** Keyed by the English group name. */
const toolText: Record<string, Partial<ToolGroup>> = {
  "Agentic AI": {
    items: en.toolbox[0].items.map((i) => (i === "Multi-agent systems" ? "Multi-Agenten-Systeme" : i)),
  },
  "CI/CD": {},
  "Cloud & IaC": {},
  "Systems & ops": { group: "Systeme & Betrieb" },
  "Code & data": { group: "Code & Daten" },
  "Ways of working": {
    group: "Arbeitsweise",
    items: ["Scrum", "Jira", "Confluence", "Git", "Code-Reviews", "Cursor", "Claude"],
  },
  Languages: { group: "Sprachen", items: ["Deutsch (C1)", "Englisch (C1)"] },
};

/** Keyed by start date. */
const educationText: Record<string, Partial<EducationItem>> = {
  "03/2021": {
    note: "Note 1,6",
    detail: "Informatik mit Schwerpunkt Softwareentwicklung und Systemarchitektur.",
  },
  "10/2020": {
    title: "Überbrückungssemester, Informatik",
    school: "Hochschule Darmstadt",
    detail: "Ein Semester Informatik zur Vorbereitung auf das reguläre Studium.",
  },
  "08/2019": { detail: "Technisches Vorbereitungsjahr in Mathematik, Physik und Informatik." },
  "01/2019": {
    title: "Intensivkurs Deutsch",
    detail: "Vollzeit-Deutschkurs, abgeschlossen auf C1-Niveau.",
  },
};

export const content: Content = {
  profile,
  experience,
  projects: merge(en.projects, (p) => p.slug, projectText, "project"),
  earlierProjects: merge(en.earlierProjects, (p) => p.title, earlierText, "earlier project"),
  toolbox: merge(en.toolbox, (g) => g.group, toolText, "toolbox group"),
  education: merge(en.education, (e) => e.start, educationText, "education entry"),
};
