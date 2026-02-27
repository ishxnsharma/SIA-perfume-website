import { CartProvider } from './context/CartContext';
import { FilterProvider } from './context/FilterContext';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import CartDrawer from './components/CartDrawer';
import HeroSection from './components/HeroSection';
import TrialSetGrid from './components/TrialSetGrid';
import CollectionGrid from './components/CollectionGrid';
import ProductCarousel from './components/ProductCarousel';
import FAQAccordion from './components/FAQAccordion';
import Footer from './components/Footer';

function App() {
  return (
    <CartProvider>
      <FilterProvider>
        <div className="min-h-screen bg-white font-sans text-gray-900">
          <AnnouncementBar />
          <Header />
          <CartDrawer />
          <main>
            <HeroSection />
            <TrialSetGrid />
            <CollectionGrid />
            <ProductCarousel />
            <FAQAccordion />
          </main>
          <Footer />
        </div>
      </FilterProvider>
    </CartProvider>
  );
}

export default App;
