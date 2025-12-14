import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Главный баннер (Hero секция) лендинга
 * Привлекает внимание посетителей и содержит основной призыв к действию
 */
const Hero = () => {
  const [bgError, setBgError] = useState(false);
  const { t } = useLanguage();

  const handleScrollToMenu = () => {
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Черный фон для остатка места */}
      <div className="absolute inset-0 bg-black z-0"></div>

      {/* Фоновое изображение справа */}
      {!bgError && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 flex justify-end items-center">
            <div className="relative h-full">
              <img
                src="/images/Hero_back.png"
                alt="Coffee background"
                className="h-full w-auto object-cover"
                onError={() => setBgError(true)}
              />
              {/* Круговое затемнение вокруг фото с плавным переходом */}
              <div 
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(circle at center, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 20%, rgba(0, 0, 0, 0.4) 35%, rgba(0, 0, 0, 0.6) 50%, rgba(0, 0, 0, 0.8) 70%, rgba(0, 0, 0, 0.95) 90%, rgba(0, 0, 0, 1) 100%)'
                }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Декоративные элементы */}
      <div className="absolute inset-0 opacity-10 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-coffee-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-coffee-400 rounded-full blur-3xl"></div>
      </div>

      {/* Контент */}
      <div className="container-custom relative z-10 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medieval font-bold text-white mb-6 animate-fade-in">
            {t('hero.welcome')}{' '}
            <span className="text-gradient-beige">{t('hero.title')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed italic">
            {t('hero.subtitle')}
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            {t('hero.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleScrollToMenu}
              className="btn-primary text-lg px-8 py-4"
            >
              {t('hero.menuBtn')}
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector('#contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-secondary text-lg px-8 py-4"
            >
              {t('hero.findBtn')}
            </a>
          </div>
        </div>
      </div>

      {/* Стрелка вниз */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
