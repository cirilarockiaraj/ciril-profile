import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageNavigation from "./components/PageNavigation";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";
import ChatAI from "./pages/ChatAI";
import { Toaster } from "@/components/ui/toaster";
import { routeMeta, siteUrl } from "./route-meta.mjs";

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const meta = routeMeta[path];
    document.title = meta?.title || "Page not found | Ciril Arockiaraj S";
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta?.description || 'Page not found');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta ? siteUrl + (path === '/' ? '' : path.slice(1) + '/') : siteUrl);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', meta ? 'index, follow, max-image-preview:large' : 'noindex, follow');
    window.scrollTo(0, 0);
  }, [pathname]);
  return <div className="App">
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/chat" element={<ChatAI />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <PageNavigation />
    <Footer />
    <Toaster />
  </div>;
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><Layout /></BrowserRouter>;
}
