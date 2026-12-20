import { getContent, getDict, paths, type Locale } from "../i18n";
import Contact from "./Contact";
import Education from "./Education";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import Projects from "./Projects";
import RevealObserver from "./RevealObserver";
import Toolbox from "./Toolbox";
import Work from "./Work";

/** The whole one-page site in one language. */
export default function Site({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const t = getDict(locale);
  const other: Locale = locale === "en" ? "de" : "en";

  return (
    <div lang={locale} className="contents">
      <Header
        text={{ ...t.header, sections: t.sections }}
        status={c.profile.status}
        email={c.profile.email}
        language={{ href: paths[other], code: other }}
      />
      <main id="main" className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <Hero c={c} t={t} />
        <Work c={c} t={t} />
        <Projects c={c} t={t} />
        <Toolbox c={c} t={t} />
        <Education c={c} t={t} />
        <Contact c={c} t={t} />
      </main>
      <Footer c={c} t={t} />
      <RevealObserver />
    </div>
  );
}
