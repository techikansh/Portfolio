import type { Metadata } from "next";
import { getDict } from "../i18n";
import Site from "../ui/Site";

const meta = getDict("de").meta;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    type: "profile",
    title: meta.title,
    description: meta.description,
    locale: meta.ogLocale,
    firstName: "Devansh",
    lastName: "Kumar",
  },
  twitter: { card: "summary", title: meta.title, description: meta.description },
  alternates: { canonical: "/de", languages: { en: "/", de: "/de", "x-default": "/" } },
};

export default function Page() {
  return <Site locale="de" />;
}
