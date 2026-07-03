import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import AboutModal from './components/modals/AboutModal';
import ContactModal from './components/modals/ContactModal';
import ProjectsModal from './components/modals/ProjectsModal';
import InterestsModal from './components/modals/InterestModal';

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ModalProvider>

          <Hero />
          <NavBar />
          <Footer />
          <AboutModal />
          <ContactModal />
          <ProjectsModal />
          <InterestsModal />

        </ModalProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;