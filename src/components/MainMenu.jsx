import { useLanguage } from '../context/LanguageContext';

/**
 * Основное меню в виде открытой книги
 * Фон - изображение книги Book.png
 * 2 блока: левая страница (кофе) и правая страница (десерты)
 */
const MainMenu = () => {
  const { t } = useLanguage();

  const coffeeDrinks = [
    { key: 'espresso', price: '150' },
    { key: 'cappuccino', price: '200' },
    { key: 'latte', price: '220' },
    { key: 'americano', price: '180' },
    { key: 'raf', price: '250' },
    { key: 'flatwhite', price: '230' },
  ];

  const desserts = [
    { key: 'cheesecake', price: '280' },
    { key: 'tiramisu', price: '300' },
    { key: 'chocolate', price: '250' },
    { key: 'french', price: '180' },
    { key: 'honey', price: '150' },
    { key: 'strudel', price: '220' },
  ];

  // Белый цвет текста для книги
  const textColor = '#FFFFFF';
  const textColorLight = '#F5F5F5';
  const priceColor = '#FFFFFF';

  return (
    <section 
      id="mainmenu" 
      className="relative overflow-hidden"
    >
      {/* Фон дерева - на весь экран */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/images/Menu_back.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      ></div>

      {/* Заголовок вне книги */}
      <div className="relative z-10 text-center pt-16 pb-8">
        <h2 className="text-5xl md:text-6xl font-medieval font-bold text-white mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
          {t('mainMenu.title')}
        </h2>
        <p className="text-xl md:text-2xl text-beige-200 font-quill" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
          {t('mainMenu.subtitle')}
        </p>
      </div>
      
      {/* Контейнер с книгой - увеличенный */}
      <div className="relative z-10 flex justify-center pb-16 px-4">
        <div 
          className="relative"
          style={{
            width: '100%',
            maxWidth: '2200px',
          }}
        >
          {/* Изображение книги */}
          <img
            src="/images/Book.png"
            alt="Menu book"
            className="w-full h-auto"
            style={{
              display: 'block',
            }}
          />

          {/* Контент поверх книги - 2 страницы */}
          <div 
            className="absolute inset-0 flex"
            style={{
              // Отступы для попадания на страницы книги
              padding: '6% 8% 10% 8%',
            }}
          >
            {/* Левая страница - Кофе */}
            <div 
              className="flex-1 flex flex-col items-center"
              style={{
                paddingRight: '2%',
                paddingLeft: '15%',
                overflow: 'hidden',
                marginTop: '50px',
                maxWidth: '800px',
              }}
            >
              <h3 
                className="text-3xl md:text-4xl lg:text-5xl font-medieval font-bold mb-6 md:mb-8 text-center"
                style={{ 
                  color: textColor,
                  textShadow: '1px 1px 2px rgba(255,255,255,0.3)',
                  marginTop: '20px',
                }}
              >
                {t('mainMenu.coffee')}
              </h3>
              
              <div className="flex flex-col gap-10 md:gap-15 lg:gap-25" style={{ maxWidth: '400px', marginTop: '50px' }}>
                {coffeeDrinks.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start"
                    style={{ maxWidth: '400px' }}
                  >
                    <div style={{ flex: 'none', width: '250px' }}>
                      <h4 
                        className="text-xl md:text-2xl lg:text-3xl font-quill font-bold"
                        style={{ color: textColor }}
                      >
                        {t(`mainMenu.drinks.${item.key}.name`)}
                      </h4>
                      <p 
                        className="text-base md:text-lg lg:text-xl font-quill"
                        style={{ color: textColorLight }}
                      >
                        {t(`mainMenu.drinks.${item.key}.description`)}
                      </p>
                    </div>
                    <div className="text-right ml-4" style={{ flex: 'none' }}>
                      <span 
                        className="text-2xl md:text-3xl lg:text-4xl font-quill font-bold"
                        style={{ color: priceColor }}
                      >
                        {item.price}
                      </span>
                      <span 
                        className="text-sm md:text-base lg:text-lg font-quill ml-1"
                        style={{ color: textColorLight }}
                      >
                        {t('mainMenu.currency')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Правая страница - Десерты */}
            <div 
              className="flex-1 flex flex-col items-center"
              style={{
                paddingLeft: '1%',
                paddingRight: '0%',
                overflow: 'hidden',
                marginTop: '50px',
                maxWidth: '500px',
              }}
            >
              <h3 
                className="text-3xl md:text-4xl lg:text-5xl font-medieval font-bold mb-6 md:mb-8 text-center"
                style={{ 
                  color: textColor,
                  textShadow: '1px 1px 2px rgba(255,255,255,0.3)',
                  marginTop: '20px',
                }}
              >
                {t('mainMenu.desserts')}
              </h3>
              
              <div className="flex flex-col gap-10 md:gap-15 lg:gap-25" style={{ maxWidth: '400px', marginTop: '50px' }}>
                {desserts.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start"
                    style={{ maxWidth: '400px' }}
                  >
                    <div style={{ flex: 'none', width: '250px' }}>
                      <h4 
                        className="text-xl md:text-2xl lg:text-3xl font-quill font-bold"
                        style={{ color: textColor }}
                      >
                        {t(`mainMenu.sweets.${item.key}.name`)}
                      </h4>
                      <p 
                        className="text-base md:text-lg lg:text-xl font-quill"
                        style={{ color: textColorLight }}
                      >
                        {t(`mainMenu.sweets.${item.key}.description`)}
                      </p>
                    </div>
                    <div className="text-right ml-4" style={{ flex: 'none' }}>
                      <span 
                        className="text-2xl md:text-3xl lg:text-4xl font-quill font-bold"
                        style={{ color: priceColor }}
                      >
                        {item.price}
                      </span>
                      <span 
                        className="text-sm md:text-base lg:text-lg font-quill ml-1"
                        style={{ color: textColorLight }}
                      >
                        {t('mainMenu.currency')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainMenu;
