export default function HeaderSSG() {
  return (
    <>
      <header id="main-header" className="fixed w-full z-50 transition-all duration-300 py-4 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <a href='/'>
              <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
                <div id="logo-icon-bg" className="p-2 rounded-lg transition-colors bg-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-brand-orange"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
                </div>
                <div className="flex flex-col">
                  <span id="logo-text" className="font-display font-bold text-xl leading-none tracking-tight uppercase transition-colors text-white">
                    Подольск<span className="text-brand-orange">Бетон</span>
                  </span>
                  <span id="logo-sub" className="text-xs font-bold uppercase tracking-widest transition-colors text-gray-300">Завод №1</span>
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex space-x-8">
              <a href="/priceList" className="nav-link font-bold text-sm uppercase tracking-wide hover:text-brand-orange transition-colors text-gray-200">Цены</a>
              <a href="/calculator" className="nav-link font-bold text-sm uppercase tracking-wide hover:text-brand-orange transition-colors text-gray-200">Калькулятор</a>
              <a href="/production" className="nav-link font-bold text-sm uppercase tracking-wide hover:text-brand-orange transition-colors text-gray-200">Производство</a>
              <a href="/delivery" className="nav-link font-bold text-sm uppercase tracking-wide hover:text-brand-orange transition-colors text-gray-200">Доставка</a>
              <a href="#contacts" className="nav-link font-bold text-sm uppercase tracking-wide hover:text-brand-orange transition-colors text-gray-200">Контакты</a>
            </nav>

            {/* Contact Button (Desktop) */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex flex-col items-end hidden xl:flex">
                  <span id="header-time" className="text-xs font-medium text-gray-300">Ежедневно 8:00 - 22:00</span>
                  <a href="tel:+74967555555" id="header-phone" className="font-display font-bold text-lg leading-none hover:text-brand-orange transition-colors text-white">
                      8 (4967) 55-55-55
                  </a>
              </div>
              <a href="/calculator" className="flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold uppercase text-xs tracking-wider transition-all shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5">
                Заказать
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button id="mobile-menu-btn" className="hover:text-brand-orange focus:outline-none transition-colors text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div id="mobile-menu" className="hidden bg-white border-t absolute top-full left-0 w-full shadow-2xl lg:hidden">
          <div className="px-4 pt-4 pb-6 space-y-2">
              <a href="/priceList" className="block px-4 py-3 rounded-lg text-lg font-bold text-gray-800 hover:text-brand-orange hover:bg-orange-50 uppercase">Цены</a>
              <a href="/calculator" className="block px-4 py-3 rounded-lg text-lg font-bold text-gray-800 hover:text-brand-orange hover:bg-orange-50 uppercase">Калькулятор</a>
              <a href="/production" className="block px-4 py-3 rounded-lg text-lg font-bold text-gray-800 hover:text-brand-orange hover:bg-orange-50 uppercase">Производство</a>
              <a href="/delivery" className="block px-4 py-3 rounded-lg text-lg font-bold text-gray-800 hover:text-brand-orange hover:bg-orange-50 uppercase">Доставка</a>
              <a href="#contacts" className="block px-4 py-3 rounded-lg text-lg font-bold text-gray-800 hover:text-brand-orange hover:bg-orange-50 uppercase">Контакты</a>
              <a href="tel:+74967555555" className="block mt-6 w-full text-center bg-brand-dark text-white px-4 py-4 rounded-xl font-bold uppercase text-lg shadow-lg">
                <div className="flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  8 (4967) 55-55-55
                </div>
              </a>
          </div>
        </div>
      </header>

      {/* Инлайн скрипт */}
      <script dangerouslySetInnerHTML={{
        __html: `
          (function() {
            // Sticky Header Effect
            const header = document.getElementById('main-header');
            const logoIconBg = document.getElementById('logo-icon-bg');
            const logoText = document.getElementById('logo-text');
            const logoSub = document.getElementById('logo-sub');
            const headerTime = document.getElementById('header-time');
            const headerPhone = document.getElementById('header-phone');
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const navLinks = document.querySelectorAll('.nav-link');

            function updateHeaderStyles() {
              if (window.scrollY > 20) {
                header.classList.add('bg-white', 'shadow-lg', 'py-2');
                header.classList.remove('py-4', 'bg-transparent');
                
                if (logoIconBg) {
                  logoIconBg.classList.add('bg-brand-orange');
                  logoIconBg.classList.remove('bg-white');
                  if (logoIconBg.firstElementChild) {
                    logoIconBg.firstElementChild.classList.add('text-white');
                    logoIconBg.firstElementChild.classList.remove('text-brand-orange');
                  }
                }

                if (logoText) {
                  logoText.classList.add('text-brand-dark');
                  logoText.classList.remove('text-white');
                }

                if (logoSub) {
                  logoSub.classList.add('text-gray-500');
                  logoSub.classList.remove('text-gray-300');
                }

                if (headerTime) {
                  headerTime.classList.add('text-gray-500');
                  headerTime.classList.remove('text-gray-300');
                }
                
                if (headerPhone) {
                  headerPhone.classList.add('text-brand-dark');
                  headerPhone.classList.remove('text-white');
                }

                if (mobileMenuBtn) {
                  mobileMenuBtn.classList.add('text-brand-dark');
                  mobileMenuBtn.classList.remove('text-white');
                }

                navLinks.forEach(link => {
                  link.classList.add('text-gray-700');
                  link.classList.remove('text-gray-200');
                });
              } else {
                header.classList.remove('bg-white', 'shadow-lg', 'py-2');
                header.classList.add('py-4', 'bg-transparent');

                if (logoIconBg) {
                  logoIconBg.classList.remove('bg-brand-orange');
                  logoIconBg.classList.add('bg-white');
                  if (logoIconBg.firstElementChild) {
                    logoIconBg.firstElementChild.classList.remove('text-white');
                    logoIconBg.firstElementChild.classList.add('text-brand-orange');
                  }
                }

                if (logoText) {
                  logoText.classList.remove('text-brand-dark');
                  logoText.classList.add('text-white');
                }

                if (logoSub) {
                  logoSub.classList.remove('text-gray-500');
                  logoSub.classList.add('text-gray-300');
                }

                if (headerTime) {
                  headerTime.classList.remove('text-gray-500');
                  headerTime.classList.add('text-gray-300');
                }

                if (headerPhone) {
                  headerPhone.classList.remove('text-brand-dark');
                  headerPhone.classList.add('text-white');
                }

                if (mobileMenuBtn) {
                  mobileMenuBtn.classList.remove('text-brand-dark');
                  mobileMenuBtn.classList.add('text-white');
                }

                navLinks.forEach(link => {
                  link.classList.remove('text-gray-700');
                  link.classList.add('text-gray-200');
                });
              }
            }

            // Mobile Menu Toggle
            function initMobileMenu() {
              const btn = document.getElementById('mobile-menu-btn');
              const menu = document.getElementById('mobile-menu');
              
              if (btn && menu) {
                btn.addEventListener('click', function(e) {
                  e.stopPropagation();
                  menu.classList.toggle('hidden');
                });

                menu.querySelectorAll('a').forEach(a => {
                  a.addEventListener('click', function() {
                    menu.classList.add('hidden');
                  });
                });

                document.addEventListener('click', function(e) {
                  if (!menu.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
                    menu.classList.add('hidden');
                  }
                });
              }
            }

            // Инициализация после полной загрузки страницы
            if (document.readyState === 'loading') {
              document.addEventListener('DOMContentLoaded', function() {
                window.addEventListener('scroll', updateHeaderStyles);
                updateHeaderStyles();
                initMobileMenu();
              });
            } else {
              window.addEventListener('scroll', updateHeaderStyles);
              updateHeaderStyles();
              initMobileMenu();
            }
          })();
        `
      }} />
    </>
  );
}