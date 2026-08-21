import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Header } from './Header';
import { Footer } from './Footer';
import { AnnouncementBar } from './AnnouncementBar';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { analytics } from '../../utils/analytics';

export const Layout: React.FC = () => {
  const location = useLocation();

  // Scroll to top and track page view on route changes
  useEffect(() => {
    window.scrollTo(0, 0);
    analytics.trackPageView(location.pathname);
  }, [location.pathname]);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    // Disable on small touch screens for native scrolling performance
    if (window.innerWidth < 768) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const animFrame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animFrame);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F1EB] text-[#171717] selection:bg-[#A58B68] selection:text-white">
      <AnnouncementBar />
      <Header />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};
