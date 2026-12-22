// Title, description, canonical and hreflang for every page, in both languages.
// Used in the browser (SeoHead) and at build time (scripts/prerender.mjs).
import { translations } from "@/lib/translations";
import { SITE_URL, ZH_LANG, localePath } from "@/lib/locale";

type Lang = "en" | "zh";
type Meta = { title: string; description: string };

const tr = (key: string, lang: Lang) => translations[key]?.[lang] ?? key;

export const PAGES: Record<string, (lang: Lang) => Meta> = {
  "/": (lang) =>
    lang === "zh"
      ? { title: `Friendly Dental Centre｜${tr("hero.subtitle", lang)}`, description: tr("hero.desc", lang) }
      : {
          title: "Friendly Dental Centre | Richmond Dental Professionals",
          description:
            "Friendly Dental Centre in Richmond, BC. Professional dental services including implants, orthodontics, pediatric dentistry, and more. Call 604-273-8315.",
        },
  "/services": (lang) => ({
    title: `${tr("nav.services", lang)}${lang === "zh" ? "｜" : " | "}Friendly Dental Centre`,
    description: tr("services.subtitle", lang),
  }),
  "/services/dental-implants": (lang) => ({
    title: tr("impl.seo.title", lang),
    description: tr("impl.seo.description", lang),
  }),
  "/faq": (lang) =>
    lang === "zh"
      ? {
          title: "Friendly Dental Centre 常見問題 | 列治文牙醫資訊",
          description: "Friendly Dental Centre 列治文牙科診所常見問題：預約、保險、CDCP、停車、付款方式與服務項目資訊。",
        }
      : {
          title: "Friendly Dental Centre FAQ | Richmond Dentist Information",
          description:
            "Find answers to common questions about appointments, insurance, CDCP coverage, parking, payments, and dental services at Friendly Dental Centre in Richmond, BC.",
        },
};

export function getHead(path: string, lang: Lang) {
  const clean = path.length > 1 ? path.replace(/\/+$/, "").toLowerCase() : path;
  const page = PAGES[clean];
  if (!page) return null;
  const en = SITE_URL + clean;
  const zh = SITE_URL + localePath(true, clean);
  return {
    ...page(lang),
    htmlLang: lang === "zh" ? ZH_LANG : "en",
    canonical: lang === "zh" ? zh : en,
    alternates: [
      { hreflang: "en", href: en },
      { hreflang: ZH_LANG, href: zh },
      { hreflang: "x-default", href: en },
    ],
  };
}
