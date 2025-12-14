import { LanguageProvider } from './context/LanguageContext';
import {
  Header,
  Hero,
  About,
  MainMenu,
  NewRecipes,
  Gallery,
  Contact,
  Footer,
} from './components';

/**
 * Главный компонент приложения
 * Собирает все секции лендинга в единую страницу
 */
function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <Header />
        <main>
          <Hero />
          <About />
          <MainMenu />
          <Gallery />
          <NewRecipes />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
