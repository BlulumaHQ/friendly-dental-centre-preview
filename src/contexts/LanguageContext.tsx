import { createContext, useContext, ReactNode } from "react";
import { translations } from "@/lib/translations";

type Lang = "en" | "zh";

interface LanguageContextType {
  lang: Lang;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// The language comes from the URL (/zh-tw/... is Chinese); switching is a normal link.
export const LanguageProvider = ({ children, lang }: { children: ReactNode; lang: Lang }) => {
  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
