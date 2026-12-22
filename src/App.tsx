import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import SeoHead from "@/components/SeoHead";
import { ZH_PREFIX, isZhPath } from "@/lib/locale";

import Index from "./pages/Index.tsx";
import Services from "./pages/Services.tsx";
import DentalImplants from "./pages/DentalImplants.tsx";
import FAQ from "./pages/FAQ.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

export const AppShell = ({ lang }: { lang: "en" | "zh" }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider lang={lang}>
        <Toaster />
        <Sonner />
        <SeoHead />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/dental-implants" element={<DentalImplants />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => {
  const zh = isZhPath(window.location.pathname);
  return (
    <BrowserRouter basename={zh ? ZH_PREFIX : "/"}>
      <AppShell lang={zh ? "zh" : "en"} />
    </BrowserRouter>
  );
};

export default App;
