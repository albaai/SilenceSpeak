import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SettingsProvider } from "@/lib/settings";
import { preloadVoices } from "@/lib/speech";
import { AppShell } from "@/components/AppShell";
import Index from "./pages/Index";
import QuickSpeak from "./pages/QuickSpeak";
import TypeToSpeak from "./pages/TypeToSpeak";
import Emergency from "./pages/Emergency";
import SavedPhrases from "./pages/SavedPhrases";
import SettingsPage from "./pages/Settings";
import NotFound from "./pages/NotFound";
import PersonalJournal from "@/pages/PersonalJournal";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    preloadVoices();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppShell>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/quick" element={<QuickSpeak />} />
                <Route path="/type" element={<TypeToSpeak />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/saved" element={<SavedPhrases />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<NotFound />} />
                <Route path="/journal" element={<PersonalJournal />} />
              </Routes>
            </AppShell>
          </BrowserRouter>
        </TooltipProvider>
      </SettingsProvider>
    </QueryClientProvider>
  );
};

export default App;
