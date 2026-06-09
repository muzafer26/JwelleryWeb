import { GoldRatesProvider } from './hooks/useGoldRates';
import Navbar from './components/Navbar';
import MetalTicker from './components/MetalTicker';
import Hero from './components/Hero';
import BusinessInfo from './components/BusinessInfo';
import CollectionShowcase from './components/CollectionShowcase';

import GoldSchemeCalculator from './components/GoldSchemeCalculator';
import GoldValueEstimator from './components/GoldValueEstimator';
import CustomerReviews from './components/CustomerReviews';
import MapSection from './components/MapSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AIChatWidget from './components/AIChatWidget';

export default function App() {
  return (
    <GoldRatesProvider>
      <Navbar />
      <Hero />
      <MetalTicker />
      <BusinessInfo />
      <CollectionShowcase />
      <GoldSchemeCalculator />
      <GoldValueEstimator />
      <CustomerReviews />
      <MapSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      <AIChatWidget />
    </GoldRatesProvider>
  );
}
