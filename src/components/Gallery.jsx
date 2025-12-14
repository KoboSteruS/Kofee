import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Компонент отдельного изображения в галерее в средневековом стиле
 */
const GalleryImage = ({ src, title, fallback }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer medieval-border border-beige-600/30">
      {!imageError ? (
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          style={{
            filter: 'sepia(10%) contrast(1.1)',
          }}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-dark-beige flex items-center justify-center text-8xl transition-transform duration-300 group-hover:scale-110">
          {fallback}
        </div>
      )}
      {/* Виньетка по краям */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, rgba(0, 0, 0, 0.4) 70%, rgba(0, 0, 0, 0.8) 100%)'
        }}
      ></div>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
        <p className="text-beige-200 font-semibold text-lg font-medieval opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {title}
        </p>
      </div>
    </div>
  );
};

/**
 * Галерея фотографий в средневековом стиле
 * Фон: черный посередине, дерево по краям (сверху и снизу)
 */
const Gallery = () => {
  const { t } = useLanguage();

  const images = [
    { id: 1, src: '/images/Cozy atmosphere.png', titleKey: 'gallery.images.cozy', fallback: '☕' },
    { id: 2, src: '/images/desserts.png', titleKey: 'gallery.images.desserts', fallback: '🍰' },
    { id: 3, src: '/images/green zone.png', titleKey: 'gallery.images.green', fallback: '🌿' },
    { id: 4, src: '/images/Book zone.png', titleKey: 'gallery.images.books', fallback: '📚' },
    { id: 5, src: '/images/KOFEE.png', titleKey: 'gallery.images.design', fallback: '🎨' },
    { id: 6, src: '/images/Team.png', titleKey: 'gallery.images.team', fallback: '👥' },
  ];

  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      {/* Фоновый слой с текстурой дерева */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/images/Menu_back.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      
      {/* Градиент: дерево по краям, черный посередине */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.95) 25%, #000000 50%, rgba(0,0,0,0.95) 75%, rgba(0,0,0,0.3) 100%)'
        }}
      ></div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-medieval font-bold text-gradient-beige mb-4">
            {t('gallery.title')}
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            {t('gallery.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((image) => (
            <GalleryImage
              key={image.id}
              src={image.src}
              title={t(image.titleKey)}
              fallback={image.fallback}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
