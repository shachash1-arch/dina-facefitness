// src/App.tsx
import CoursePlayer from "./pages/CoursePlayer";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Bonus from "./pages/Bonus";
import FAQ from "./pages/FAQ";
import NotFound from "./pages/NotFound";
import MoreBonuses from "./pages/MoreBonuses";
import BokalMassagePage from "./pages/BokalMassagePage/BokalMassagePage"; // ← שורה חשובה
import Login from "./pages/Login";  // ✅ זה יעבוד גם עם .tsx
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Footer from "./components/Footer";
import Terms from "./pages/Terms";
import Preview from "./pages/Preview";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/bonus" element={<Bonus />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/bonuses" element={<MoreBonuses />} />
          <Route path="/bokal-massage" element={<BokalMassagePage />} />
          <Route path="/course/bokal" element={<Navigate to="/login" replace />} />
          <Route path="/free-lesson" element={<Preview />} />
          <Route path="/preview" element={<Navigate to="/free-lesson" replace />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/course/:courseId" element={<CoursePlayer />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
