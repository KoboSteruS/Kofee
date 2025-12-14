import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Компонент шапки сайта с навигацией
 * Включает мобильное меню и плавную прокрутку к секциям
 * Скрывается при прокрутке вниз, появляется при прокрутке вверх
 */
const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { language, toggleLanguage, t } = useLanguage();

  // Отслеживание направления скролла
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Если скроллим вниз и прошли 100px - прячем
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } 
      // Если скроллим вверх - показываем
      else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: t('header.home'), href: '#home' },
    { name: t('header.about'), href: '#about' },
    { name: t('header.menu'), href: '#menu' },
    { name: t('header.gallery'), href: '#gallery' },
    { name: t('header.contact'), href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 bg-transparent ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Логотип */}
          <div className="flex items-center space-x-3">
            {!logoError ? (
              <img
                src="/images/logo.png"
                alt="KOFFE Logo"
                className="h-20 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="w-12 h-12 bg-coffee-600 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">☕</span>
              </div>
            )}
            <span className="text-2xl font-medieval font-bold text-gradient-beige">
              KOFEE
            </span>
          </div>

          {/* Десктопное меню */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-medium transition-colors duration-300 font-medieval text-white hover:text-beige-300"
              >
                {item.name}
              </a>
            ))}
            
            {/* Кнопка переключения языка */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-beige-600/20 hover:bg-beige-600/40 transition-colors duration-300 border border-beige-500/30"
            >
              <span className="text-white font-medieval text-sm">
                {language === 'ru' ? '🇷🇺 RU' : '🇬🇧 EN'}
              </span>
            </button>
          </div>

          {/* Кнопки мобильной версии */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Кнопка языка для мобильной версии */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg bg-beige-600/20 hover:bg-beige-600/40 transition-colors border border-beige-500/30"
            >
              <span className="text-white text-sm">
                {language === 'ru' ? 'RU' : 'EN'}
              </span>
            </button>
            
            {/* Кнопка мобильного меню */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg transition-colors text-white hover:bg-white/10"
              aria-label="Меню"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4 bg-white rounded-lg shadow-lg p-4 mt-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-gray-800 font-medium hover:text-coffee-600 transition-colors py-2"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
