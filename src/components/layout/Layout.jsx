import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppFloat } from './WhatsAppFloat';
import { ScrollToTop } from './ScrollToTop';

export function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-brand-cream text-brand-charcoal">
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
