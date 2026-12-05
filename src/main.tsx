import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import Book from "./pages/Book";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import CookieConsent from "./components/CookieConsent";
import { startAnalyticsConsent } from "./lib/analytics";
import "./styles.css";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.style.scrollBehavior = previous;
  }, [pathname, hash]);

  return null;
}

startAnalyticsConsent();
const root = document.getElementById("root");
if (!root) throw new Error("Website root is missing");
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ScrollToTop />
        <div id="website-content"><Routes>
          <Route path="/" element={<Index />} />
          <Route path="/book" element={<Book />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes></div>
        <CookieConsent />
      </BrowserRouter>
      <Analytics />
    </QueryClientProvider>
  </React.StrictMode>,
);
