import { useLanguage } from '../context/LanguageContext';

/**
 * Секция "Где нас найти" в средневековом стиле
 * Оформление под старинную карту с координатами трактира
 * Фон: дерево сверху, черный снизу
 */
const Contact = () => {
  const { t } = useLanguage();

  const contactInfo = [
    {
      image: '/images/map.png',
      titleKey: 'contact.address.title',
      contentKey: 'contact.address.content',
    },
    {
      image: '/images/Time.png',
      titleKey: 'contact.hours.title',
      contentKey: 'contact.hours.content',
    },
    {
      image: '/images/mail.png',
      titleKey: 'contact.phone.title',
      contentKey: 'contact.phone.content',
    },
    {
      image: '/images/Billboard.png',
      titleKey: 'contact.email.title',
      contentKey: 'contact.email.content',
    },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden text-white">
      {/* Фоновый слой с текстурой дерева */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/images/Menu_back.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      
      {/* Градиент: дерево сверху, черный снизу */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.9) 70%, #000000 100%)'
        }}
      ></div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-medieval font-bold text-gradient-beige mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Контактная информация в стиле карты */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-lg shadow-xl hover:scale-105 transition-all duration-300"
                  style={{ minHeight: '200px' }}
                >
                  {/* Фоновое изображение с затемнением */}
                  <div className="absolute inset-0">
                    <img 
                      src={info.image} 
                      alt={t(info.titleKey)}
                      className="w-full h-full object-cover"
                    />
                    {/* Затемняющий оверлей */}
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.7) 100%)'
                      }}
                    ></div>
                  </div>
                  
                  {/* Контент поверх затемнения */}
                  <div className="relative z-10 p-5 h-full flex flex-col justify-end">
                    <h3 className="text-lg font-semibold mb-2 text-white font-medieval drop-shadow-lg">
                      {t(info.titleKey)}
                    </h3>
                    <p className="text-gray-200 whitespace-pre-line text-sm drop-shadow-md">
                      {t(info.contentKey)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Социальные сети */}
            <div className="mt-8">
              <h3 className="text-2xl font-semibold mb-4 text-beige-300 font-medieval">{t('contact.social')}</h3>
              <div className="flex space-x-4">
                {['Instagram', 'VK', 'Telegram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="parchment-card hover:scale-105 transition-all duration-300 text-ink font-medieval"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Форма обратной связи */}
          <div className="parchment-card">
            <h3 className="text-2xl font-semibold mb-6 text-ink font-medieval">{t('contact.form.title')}</h3>
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder={t('contact.form.name')}
                  className="w-full px-4 py-3 rounded-md bg-white/90 border-2 border-decorative/50 text-ink placeholder-ink/50 focus:outline-none focus:ring-2 focus:ring-beige-500 medieval-border"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder={t('contact.form.email')}
                  className="w-full px-4 py-3 rounded-md bg-white/90 border-2 border-decorative/50 text-ink placeholder-ink/50 focus:outline-none focus:ring-2 focus:ring-beige-500 medieval-border"
                />
              </div>
              <div>
                <textarea
                  placeholder={t('contact.form.message')}
                  rows="5"
                  className="w-full px-4 py-3 rounded-md bg-white/90 border-2 border-decorative/50 text-ink placeholder-ink/50 focus:outline-none focus:ring-2 focus:ring-beige-500 resize-none medieval-border"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full btn-primary"
              >
                {t('contact.form.submit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
