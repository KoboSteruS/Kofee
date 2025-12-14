import { useLanguage } from '../context/LanguageContext';

/**
 * Секция новых рецептов в средневековом стиле
 * Новые рецепты оформлены как старинные записи на пергаменте
 * Фон - фото пергамента, шрифт - перьевая ручка
 */
const NewRecipes = () => {
  const { t } = useLanguage();

  const drinks = [
    {
      key: 'cappuccino',
      price: '200',
      image: '/images/Cappuchino.png',
    },
    {
      key: 'latte',
      price: '220',
      image: '/images/Latte.png',
    },
    {
      key: 'tea',
      price: '180',
      image: '/images/Tea.png',
    },
  ];

  return (
    <section 
      id="menu" 
      className="relative overflow-hidden min-h-screen py-20"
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
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Заголовок и подзаголовок - за пределами пергамента */}
        <div className="text-center mb-8 md:mb-12 w-full max-w-[1800px] px-4">
          <h2 className="text-6xl md:text-8xl font-quill font-bold text-white mb-4" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.5)' }}>
            {t('newRecipes.title')}
          </h2>
          <p className="text-2xl md:text-3xl text-beige-200 max-w-2xl mx-auto font-quill" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            {t('newRecipes.subtitle')}
          </p>
        </div>

        {/* Блок с пергаментом - по центру, увеличенная ширина */}
        <div className="flex-shrink-0 w-full max-w-[1800px] px-4">
          {/* Пергаментный фон */}
          <div 
            className="relative p-8 md:p-12"
            style={{
              backgroundImage: 'url(/images/catalog_back.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              minHeight: '1550px',
            }}
          >

            {/* Напитки */}
            <div className="flex flex-col gap-5 md:gap-20" style={{ marginTop: '160px' }}>
              {drinks.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row gap-6 md:gap-2 items-start"
                >
                  {/* Левая часть - только фото */}
                  <div className="flex-shrink-0 flex justify-center items-center relative" style={{ width: '320px', height: '320px', opacity: '0.7' }}>
                    <img
                      src={item.image}
                      alt={t(`newRecipes.drinks.${item.key}.name`)}
                      className="object-contain"
                      style={{
                        width: '350px',
                        height: '350px',
                        maskImage: 'radial-gradient(ellipse 85% 85% at center, rgba(0,0,0,1) 75%, rgba(0,0,0,0.5) 90%, rgba(0,0,0,0) 100%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at center, rgba(0,0,0,1) 75%, rgba(0,0,0,0.5) 90%, rgba(0,0,0,0) 100%)',
                        filter: 'blur(0.5px)',
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  
                  {/* Средняя часть - название, описание, цена */}
                  <div className="flex-1 flex flex-col justify-center text-center md:text-left">
                    <h4 className="text-4xl md:text-5xl font-quill font-bold text-ink mb-3" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                      {t(`newRecipes.drinks.${item.key}.name`)}
                    </h4>
                    <p className="text-ink/80 text-4xl mb-4 font-quill" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.1)' }}>
                      {t(`newRecipes.drinks.${item.key}.description`)}
                    </p>
                    <div className="flex items-center justify-center md:justify-start space-x-3">
                      <span className="text-6xl md:text-7xl font-quill font-bold text-ink" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                        {item.price}
                      </span>
                      <span className="text-2xl text-ink/80 font-quill">{t('newRecipes.currency')}</span>
                    </div>
                  </div>
                  
                  {/* Правая часть - рецепт */}
                  <div className="flex-1 text-left">
                    <h5 className="text-3xl md:text-4xl font-quill font-bold text-ink mb-3" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                      {t('newRecipes.recipe')}
                    </h5>
                    <pre className="text-ink/90 text-xl md:text-2xl font-quill whitespace-pre-wrap" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.1)', fontFamily: 'inherit' }}>
                      {t(`newRecipes.drinks.${item.key}.recipe`)}
                    </pre>
                  </div>
                </div>
              ))}
            </div>

            {/* Печать - внутри пергамента, снизу справа */}
            <div 
              className="absolute"
              style={{
                bottom: '10px',
                right: '-60px',
              }}
            >
              <img
                src="/images/stamp.png"
                alt="Menu stamp"
                className="object-contain opacity-90"
                style={{
                  width: '400px',
                  height: '400px',
                  filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewRecipes;
