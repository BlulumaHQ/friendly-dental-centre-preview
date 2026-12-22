// Chinese pages live under /zh-tw/...; every other URL is English.
export const SITE_URL = "https://friendlydental.ca";
export const ZH_PREFIX = "/zh-tw";
export const ZH_LANG = "zh-Hant-TW";

export const isZhPath = (pathname: string) => /^\/zh-tw(\/|$)/i.test(pathname);

/** "/zh-tw/faq" -> "/faq", "/zh-tw/" -> "/" */
export const stripLocale = (pathname: string) => pathname.replace(/^\/zh-tw(?=\/|$)/i, "") || "/";

/** English path -> path in the requested language ("/" -> "/zh-tw/"). */
export const localePath = (zh: boolean, path: string) =>
  zh ? (path === "/" ? `${ZH_PREFIX}/` : `${ZH_PREFIX}${path}`) : path;

/** Same page in the other language, keeping query and hash. */
export const otherLocaleHref = (toZh: boolean, pathname: string, search = "", hash = "") =>
  localePath(toZh, stripLocale(pathname)) + search + hash;
