import type { Content } from "../content";
import type { Dict } from "../i18n";

export default function Footer({ c, t }: { c: Content; t: Dict }) {
  const { profile } = c;
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
      <div className="label mt-24 grid grid-cols-1 gap-3 border-t border-ink py-6 text-muted sm:mt-32 sm:grid-cols-3">
        <p>
          © {year} {profile.firstName} {profile.lastName}
        </p>
        <p className="text-pretty sm:text-center">{t.footer.setIn}</p>
        <p className="sm:text-right">
          <a href="#top" className="link-rule">
            {t.footer.top}
          </a>
        </p>
      </div>
    </footer>
  );
}
