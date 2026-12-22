import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { getHead } from "@/lib/pageHead";

const upsert = (selector: string, tag: "meta" | "link", attrs: Record<string, string>) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
};

const SeoHead = () => {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant-TW" : "en";
    const head = getHead(pathname, lang);
    if (!head) {
      document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((el) => el.remove());
      return;
    }
    document.title = head.title;
    upsert('meta[name="description"]', "meta", { name: "description", content: head.description });
    upsert('meta[property="og:title"]', "meta", { property: "og:title", content: head.title });
    upsert('meta[property="og:description"]', "meta", { property: "og:description", content: head.description });
    upsert('meta[property="og:url"]', "meta", { property: "og:url", content: head.canonical });
    upsert('meta[name="twitter:title"]', "meta", { name: "twitter:title", content: head.title });
    upsert('meta[name="twitter:description"]', "meta", { name: "twitter:description", content: head.description });
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: head.canonical });
    head.alternates.forEach((a) =>
      upsert(`link[rel="alternate"][hreflang="${a.hreflang}"]`, "link", { rel: "alternate", ...a }),
    );
  }, [pathname, lang]);

  return null;
};

export default SeoHead;
