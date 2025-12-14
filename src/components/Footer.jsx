import { useLanguage } from '../context/LanguageContext';

/**
 * Подвал сайта в средневековом стиле
 * Выглядит как печать гильдии с символами (перо, свиток)
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  const navItems = [
    { nameKey: 'header.home', href: '#home' },
    { nameKey: 'header.about', href: '#about' },
    { nameKey: 'header.menu', href: '#menu' },
    { nameKey: 'header.gallery', href: '#gallery' },
    { nameKey: 'header.contact', href: '#contact' },
  ];

  return (
    <footer className="bg-black border-t-2 border-beige-800/30 text-gray-300 py-12">
      <div className="container-custom px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* О трактире - печать гильдии */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/images/logo.png" 
                alt="KOFEE Logo" 
                className="h-12 w-auto"
              />
              <span className="text-2xl font-medieval font-bold text-gradient-beige">
                KOFEE
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              {t('footer.description')}
            </p>
          </div>

          {/* Быстрые ссылки */}
          <div>
            <h4 className="text-beige-300 font-semibold mb-4 font-medieval">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(item.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-gray-400 hover:text-beige-300 transition-colors text-sm"
                  >
                    {t(item.nameKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Контакты через символы */}
          <div>
            <h4 className="text-beige-300 font-semibold mb-4 font-medieval">{t('footer.contacts')}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>{t('contact.address.content').split('\n')[0]}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>{t('contact.phone.content')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>✉️</span>
                <span>{t('contact.email.content')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Копирайт - печать гильдии */}
        <div className="border-t border-beige-800/30 pt-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <span>📜</span>
            <p className="text-gray-400 text-sm">
              © {currentYear} KOFEE. {t('footer.copyright')}
            </p>
            <span>📜</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
