import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ScrollProgress } from './ScrollProgress';
import { Toast } from './Toast';

interface LayoutProps {
  children: ReactNode;
  toastMessage: string | null;
  onDismissToast: () => void;
}

export function Layout({ children, toastMessage, onDismissToast }: LayoutProps) {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Move focus gently to main region on route change for screen-reader continuity
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-cream text-ink">
      <ScrollProgress />
      <Navbar />
      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>
      <Footer />
      <Toast message={toastMessage} onDismiss={onDismissToast} />
    </div>
  );
}
