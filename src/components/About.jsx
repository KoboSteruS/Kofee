import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Секция "О трактире" в средневековом стиле
 * Рассказывает историю KOFEE как легенду
 * Фон: сверху черный, снизу текстура дерева
 */
const About = () => {
  const [coffeeImageError, setCoffeeImageError] = useState(false);
  const { t } = useLanguage();

  // Фото путников
  const travelers = [
    { src: '/images/man1.jpg', alt: 'Traveler 1' },
    { src: '/images/women1.jpg', alt: 'Traveler 2' },
    { src: '/images/man2.jpg', alt: 'Traveler 3' },
    { src: '/images/women2.jpg', alt: 'Traveler 4' },
  ];

  const features = [
    {
      image: '/images/Coffee beans.png',
      titleKey: 'about.features.beans.title',
      descKey: 'about.features.beans.description',
    },
    {
      image: '/images/Alchemic.png',
      titleKey: 'about.features.masters.title',
      descKey: 'about.features.masters.description',
    },
    {
      image: '/images/Love.png',
      titleKey: 'about.features.passion.title',
      descKey: 'about.features.passion.description',
    },
    {
      image: '/images/Reciept.png',
      titleKey: 'about.features.recipes.title',
      descKey: 'about.features.recipes.description',
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Фоновый слой с текстурой дерева */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/images/Menu_back.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      
      {/* Градиент: черный сверху, прозрачный снизу (показывает дерево) */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, #000000 0%, #000000 30%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.4) 100%)'
        }}
      ></div>

      <div className="container-custom relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Текстовый блок */}
          <div>
            <h2 className="text-4xl md:text-5xl font-medieval font-bold text-gradient-beige mb-6">
              {t('about.title')}
            </h2>
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p className="italic text-beige-300">
                {t('about.quote')}
              </p>
              <p>
                {t('about.text1')}
              </p>
              <p>
                {t('about.text2')}
              </p>
            </div>
            {/* Блок с путниками */}
            <div className="flex items-center space-x-4 mt-8">
              <div className="flex -space-x-3">
                {travelers.map((traveler, i) => (
                  <img
                    key={i}
                    src={traveler.src}
                    alt={traveler.alt}
                    className="w-16 h-16 rounded-full object-cover border-3 border-beige-400 shadow-lg"
                    style={{ 
                      borderWidth: '3px',
                      borderColor: '#B8874C'
                    }}
                  />
                ))}
              </div>
              <div>
                <p className="font-semibold text-beige-400 text-xl">5000+</p>
                <p className="text-sm text-gray-400">{t('about.travelers')}</p>
              </div>
            </div>
          </div>

          {/* Фото кофейни */}
          <div className="relative">
            <div className="aspect-square rounded-lg bg-gradient-dark-beige shadow-2xl overflow-hidden medieval-border border-beige-600/50">
              {!coffeeImageError ? (
                <img
                  src="/images/KOFEE.png"
                  alt="KOFEE"
                  className="w-full h-full object-cover"
                  onError={() => setCoffeeImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-9xl opacity-80">☕</span>
                </div>
              )}
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-beige-600 to-beige-800 rounded-lg -z-10 border-2 border-beige-500/30"></div>
          </div>
        </div>

        {/* Особенности в средневековом стиле */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-xl hover:scale-105 transition-transform duration-300"
              style={{ minHeight: '280px' }}
            >
              {/* Фоновое изображение с затемнением */}
              <div className="absolute inset-0">
                <img 
                  src={feature.image} 
                  alt={t(feature.titleKey)}
                  className="w-full h-full object-cover"
                />
                {/* Затемняющий оверлей */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.7) 100%)'
                  }}
                ></div>
              </div>
              
              {/* Контент поверх затемнения */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-end text-center">
                <h3 className="text-xl font-semibold text-white mb-2 font-medieval drop-shadow-lg">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-gray-200 text-sm drop-shadow-md">{t(feature.descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
