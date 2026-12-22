// Build-time server rendering, used by scripts/prerender.mjs.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppShell } from "./App";
import { PAGES, getHead } from "@/lib/pageHead";
import { ZH_PREFIX, localePath } from "@/lib/locale";

export const paths = Object.keys(PAGES);

export function render(path: string, lang: "en" | "zh") {
  const zh = lang === "zh";
  const body = renderToString(
    <StaticRouter basename={zh ? ZH_PREFIX : "/"} location={zh ? `${ZH_PREFIX}${path}` : path}>
      <AppShell lang={lang} />
    </StaticRouter>,
  );
  return { body, head: getHead(path, lang)!, url: localePath(zh, path) };
}
