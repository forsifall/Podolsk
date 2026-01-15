import { Inter } from 'next/font/google';
import './globals.css';
import HeaderSSG from '@/components/HeaderSSG';

// Оптимизированная загрузка шрифта
const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-inter',
});

export default function RootLayout({ children }) {



  return (
  <html lang="ru" className={inter.className}>
      <body className="scroll-smooth">
        {/* <!-- HEADER (Static) --> */}
        <HeaderSSG />

        {children}
        
        {/* <!-- FOOTER (Static) --> */}
        <footer id="contacts" className="bg-brand-dark text-white pt-16 pb-8 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              
              <div className="col-span-1 md:col-span-1">
                <div className="text-2xl font-bold mb-6 text-white uppercase tracking-wider">
                    Подольск<span className="text-brand-orange">Бетон</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Производство и доставка бетона всех марок. Надежный партнер для вашего строительства с 2010 года.
                </p>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-orange"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>Работаем круглосуточно</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-6">Навигация</h4>
                <ul className="space-y-3">
                  <li><a href="#prices" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Цены</a></li>
                  <li><a href="#calculator" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Калькулятор</a></li>
                  <li><a href="#production" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Производство</a></li>
                  <li><a href="#delivery" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Доставка</a></li>
                  <li><a href="#contacts" className="text-gray-400 hover:text-brand-orange transition-colors text-sm">Контакты</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-6">Контакты</h4>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-orange mt-0.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    <span className="text-gray-400 text-sm">Московская обл., г. Подольск, Промышленная ул., д. 1</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-orange"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <a href="tel:+74967555555" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
                      8 (4967) 55-55-55
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-orange"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    <a href="mailto:zakaz@beton-podolsk.ru" className="text-gray-400 hover:text-white transition-colors text-sm">
                      zakaz@beton-podolsk.ru
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-1 h-48 rounded-xl overflow-hidden bg-gray-800 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-gray-500 text-sm">Яндекс.Карта</p>
                </div>
                <div className="absolute bottom-2 right-2 bg-white/90 text-black text-xs px-2 py-1 rounded">
                  Зона доставки: Подольск + 50км
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm">
                © 2024 ПодольскБетон. Все права защищены.
              </p>
              <p className="text-gray-600 text-xs">
                Сайт носит информационный характер.
              </p>
            </div>
          </div>
        </footer>

        {/* <!-- AI CHAT ISLAND --> */}
        <div id="ai-chat-root"></div>
      </body>
    </html>
  );
}