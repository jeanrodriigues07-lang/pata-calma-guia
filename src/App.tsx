import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Advertorial from "@/pages/Advertorial";
import Sales from "@/pages/Sales";
import { BreedProvider } from "@/context/BreedContext";
import { ToastProvider } from "@/context/ToastContext";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function MetaPixelPageView() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.fbq?.("track", "PageView");
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BreedProvider>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <MetaPixelPageView />
          <Routes>
            <Route path="/" element={<Advertorial />} />
            <Route path="/advertorial" element={<Advertorial />} />
            <Route path="/oferta" element={<Sales />} />
            <Route path="/vendas" element={<Sales />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </BreedProvider>
  );
}
