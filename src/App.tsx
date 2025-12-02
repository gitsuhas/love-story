import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import TheBeginning from "./pages/TheBeginning";
import OurMemories from "./pages/OurMemories";
import YouAreBeautiful from "./pages/YouAreBeautiful";
import ForeverWithYou from "./pages/ForeverWithYou";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/the-beginning" element={<TheBeginning />} />
          <Route path="/our-memories" element={<OurMemories />} />
          <Route path="/you-are-beautiful" element={<YouAreBeautiful />} />
          <Route path="/forever-with-you" element={<ForeverWithYou />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
