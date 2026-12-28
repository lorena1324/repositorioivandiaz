import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Portafolio from "./pages/Portafolio";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { getPreferredLang } from "@/i18n/lang";

const queryClient = new QueryClient();

const RootRedirect = () => <Navigate to={`/${getPreferredLang()}`} replace />;

const LangLayout = () => {
  const { lang } = useParams();
  if (lang !== "es" && lang !== "en") {
    return <Navigate to={`/${getPreferredLang()}`} replace />;
  }
  return <Outlet />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <WhatsAppButton />
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/:lang" element={<LangLayout />}>
              <Route index element={<Index />} />
              <Route path="portafolio" element={<Portafolio />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </LanguageProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
