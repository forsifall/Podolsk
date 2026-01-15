import React from 'react';
import LeadForm from '@/components/LeadForm';
import Calculator from '@/components/Calculator';
import { Calculator as CalcIcon, Check, Truck, ArrowRight } from 'lucide-react';

const Home = () => {
  
  return (
    <>

{/* <!-- HERO SECTION (Static with React Form Island) --> */}
<div className="relative bg-brand-dark overflow-hidden min-h-[700px] flex items-center pt-20">
    {/* <!-- Background --> */}
    <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/95 to-brand-dark/50 z-10"></div>
        <img src="https://images.unsplash.com/photo-1518655061710-5ccf392c275a?q=80&w=2574&auto=format&fit=crop" alt="Concrete Plant Background" className="w-full h-full object-cover opacity-30" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* <!-- Left Content --> */}
            <div className="lg:col-span-7 space-y-8 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-orange/10 border border-brand-orange/20 text-brand-orange font-bold uppercase tracking-widest text-xs rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    Бетонный завод №1 в Подольске
                </div>
                
                <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-white leading-[1.1] uppercase">
                    БЕТОН С ДОСТАВКОЙ <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-yellow-500">
                        ОТ ПРОИЗВОДИТЕЛЯ
                    </span>
                </h1>

                <p className="text-xl text-gray-300 max-w-xl leading-relaxed">
                    Отгружаем бетон всех марок (М100-М600) круглосуточно. Собственная лаборатория, паспорт качества на каждую партию.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-200">
                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-brand-orange shrink-0"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        <span className="font-medium text-sm">ГОСТ 7473-2010 <br/><span className="text-gray-400 text-xs">Строгий контроль</span></span>
                    </div>
                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-brand-orange shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                        <span className="font-medium text-sm">Честный объем <br/><span className="text-gray-400 text-xs">Весовой контроль</span></span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <a href="#calculator" className="inline-flex justify-center items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded font-bold text-lg uppercase tracking-wide transition-all shadow-[0_0_30px_rgba(255,107,0,0.3)] hover:translate-y-[-2px]">
                        Рассчитать стоимость
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </a>
                    <a href="tel:+74967555555" className="inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/10 px-8 py-4 rounded font-bold text-lg uppercase tracking-wide transition-all backdrop-blur-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/><path d="m15.7 5.7.9-.9"/><path d="m13.4 8.3.9.9"/><path d="m18.3 2.8.9.9"/></svg>
                        Заказать звонок
                    </a>
                </div>
            </div>

            {/* <!-- Right Column - Truck & Form Island --> */}
            <div className="lg:col-span-5 relative">
                {/* <!-- Concrete Mixer Truck Image --> */}
                 <img 
                    src="https://pngimg.com/d/concrete_mixer_PNG45.png"
                    alt="Бетономешалка"
                    className="hidden lg:block absolute -right-40 top-1/2 -translate-y-1/2 w-[700px] z-0 drop-shadow-2xl brightness-110 pointer-events-none"
                />
                
                {/* <!-- React Island: LeadForm --> */}
                <div id="lead-form-root" className="relative z-10">
                    <LeadForm />
                </div>
            </div>
        </div>
        
        {/* <!-- Mobile Truck --> */}
         <div className="lg:hidden mt-8 flex justify-center">
           <img src="https://pngimg.com/d/concrete_mixer_PNG45.png" alt="Бетономешалка" className="w-3/4 drop-shadow-xl" />
         </div>
    </div>
    
    {/* <!-- Texture Overlay --> */}
    <div className="absolute inset-0 z-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
</div>

{/* <!-- FEATURES (Static) --> */}
<section className="py-24 bg-white" id="production">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-16 mb-16 items-center">
        <div>
             <span className="text-brand-orange font-bold tracking-widest uppercase text-xs mb-3 block">Наши преимущества</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark uppercase mb-6 leading-tight">
                Почему строители <br/> выбирают <span className="text-brand-orange">Нас</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
                «ПодольскБетон» — это завод полного цикла. Мы контролируем качество от закупки инертных материалов до заливки в вашу опалубку. 
                Наш приоритет — соответствие ГОСТ и честные отношения с заказчиком.
            </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
             <div className="bg-gray-100 rounded-2xl p-6 text-center">
                <div className="text-4xl font-display font-bold text-brand-dark mb-1">10+</div>
                <div className="text-sm text-gray-500 font-bold uppercase">Лет на рынке</div>
             </div>
             <div className="bg-brand-orange rounded-2xl p-6 text-center text-white">
                <div className="text-4xl font-display font-bold mb-1">500К+</div>
                <div className="text-sm text-white/80 font-bold uppercase">Кубов отгружено</div>
             </div>
        </div>
    </div>
    
    {/* <!-- Feature Cards Grid (Static HTML) --> */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
         {/* <!-- Card 1 --> */}
        <div className="bg-gray-50 hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-orange/20 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 border border-gray-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-brand-orange group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/></svg>
            </div>
            <h3 className="text-xl font-bold font-display text-brand-dark mb-3">Собственный РБУ</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Немецкое оборудование Liebherr. Производительность 120 м³/час. Никаких посредников.</p>
        </div>
        {/* <!-- Card 2 --> */}
        <div className="bg-gray-50 hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-orange/20 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 border border-gray-100">
                 <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-brand-orange group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/></svg>
            </div>
            <h3 className="text-xl font-bold font-display text-brand-dark mb-3">Аккредитованная лаборатория</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Проверяем каждую машину. Выдаем паспорт качества ГОСТ 7473-2010 на каждый миксер.</p>
        </div>
        {/* <!-- Card 3 --> */}
        <div className="bg-gray-50 hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-orange/20 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 border border-gray-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-brand-orange group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>
            </div>
            <h3 className="text-xl font-bold font-display text-brand-dark mb-3">Честный объем</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Автоматизированная система весового контроля. Вы платите только за реальный бетон.</p>
        </div>
         {/* <!-- Card 4 --> */}
         <div className="bg-gray-50 hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-orange/20 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 border border-gray-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-brand-orange group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
            </div>
            <h3 className="text-xl font-bold font-display text-brand-dark mb-3">Свой автопарк — 25 машин</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Миксеры 7, 9, 12 кубов. Автобетононасосы (22-52м). Доставка точно ко времени.</p>
        </div>
        {/* <!-- Card 5 --> */}
        <div className="bg-gray-50 hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-orange/20 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 border border-gray-100">
                 <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-brand-orange group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <h3 className="text-xl font-bold font-display text-brand-dark mb-3">Работаем 24/7</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Круглосуточная отгрузка и доставка. Ночные заливки без наценок по договоренности.</p>
        </div>
         {/* <!-- Card 6 --> */}
         <div className="bg-gray-50 hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-orange/20 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 border border-gray-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-brand-orange group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h3 className="text-xl font-bold font-display text-brand-dark mb-3">Гарантия марки</h3>
            <p className="text-gray-600 leading-relaxed text-sm">Используем гранитный щебень 1-й категории и цемент М500 Д0. Пробы хранятся 28 дней.</p>
        </div>
    </div>
  </div>
</section>

    {/* <!-- PRICE LIST ISLAND --> */}
    {/* <div id="price-list-root">
      <PriceList />
    </div> */}

    {/* <!-- CALCULATOR ISLAND --> */}
        <section id="calculator" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange rounded-full mix-blend-overlay filter blur-[100px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Header Info */}
            <div>
                 <span className="text-brand-orange font-bold tracking-widest uppercase text-xs mb-3 block">Калькулятор 24/7</span>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-white uppercase mb-6">Рассчитайте <br/> стоимость бетона</h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    Используйте наш онлайн-калькулятор для предварительного расчета. Укажите размеры фундамента или плиты, выберите марку и расстояние до объекта.
                </p>
                
                <div className="hidden lg:block bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2"><Truck className="h-5 w-5 text-brand-orange"/> Информация о доставке</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>• Минимальный объем оплаты доставки — 5 м³.</li>
                        <li>• Время на разгрузку — 60 минут бесплатно.</li>
                        <li>• Простой автобетоносмесителя — 1500 руб/час.</li>
                        <li>• Доставка осуществляется миксерами 7, 9 и 12 кубов.</li>
                    </ul>
                </div>
            </div>

            {/* Calculator Card */}
            <Calculator />

        </div>
      </div>
    </section>

    {/* <!-- DETAILED INFO & FAQ (Static) --> */}
    <section id="lab" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid lg:grid-cols-2 gap-16 items-center">
             {/* <!-- Content --> */}
             <div>
                <div className="inline-flex items-center gap-2 mb-4 text-brand-orange font-bold uppercase tracking-wider text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>
                    Контроль качества
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark mb-6 leading-tight">
                    Собственная <br/> <span className="text-brand-orange">Аккредитованная Лаборатория</span>
                </h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    Мы не "бодяжим". Каждая партия бетона проходит проверку в нашей лаборатории (Свидетельство №342/23). 
                    Мы проверяем инертные материалы на входе и качество смеси на выходе.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h4 className="font-bold text-brand-dark mb-2 flex items-center gap-2">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                             Входной контроль
                        </h4>
                        <p className="text-sm text-gray-500">Проверка песка и щебня на глину, влажность и зерновой состав ежедневно.</p>
                    </div>
                     <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h4 className="font-bold text-brand-dark mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            Выходной контроль
                        </h4>
                        <p className="text-sm text-gray-500">Отбор проб с каждого миксера. Проверка на подвижность, плотность и прочность.</p>
                    </div>
                </div>

                <div className="inline-flex items-center gap-4 bg-brand-blue text-white p-4 rounded-xl shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"/><polyline points="14 2 14 8 20 8"/><path d="m3 15 2 2 4-4"/></svg>
                    <div>
                        <p className="font-bold text-lg">Паспорт качества ГОСТ 7473-2010</p>
                        <p className="text-sm text-gray-400">Выдается водителем на каждую поставку</p>
                    </div>
                </div>
             </div>

             {/* <!-- Image --> */}
             <div className="relative">
                <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                        src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" 
                        alt="Лаборатория бетона" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8">
                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                            <div className="text-4xl font-display font-bold text-white mb-1">100%</div>
                            <p className="text-gray-300 font-medium">Соответствие заявленной марке</p>
                        </div>
                    </div>
                </div>
                 <div className="absolute -top-6 -right-6 bg-brand-orange text-white w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-xl font-bold uppercase text-center text-xs p-2 animate-bounce-slow">
                    Контроль<br/><span className="text-xl">Качества</span>
                </div>
             </div>
           </div>
        </div>
    </section>

    {/* <!-- FAQ (Static Details/Summary) --> */}
    <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                 <h2 className="font-display text-3xl font-bold text-brand-dark mb-4 uppercase">Вопрос-ответ</h2>
            </div>
            
            <div className="space-y-4">
                <details className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <summary className="flex justify-between items-center cursor-pointer p-6 bg-white hover:bg-gray-50 transition-colors">
                        <span className="font-bold text-brand-dark text-lg pr-4">За сколько времени нужно заказывать бетон?</span>
                        <svg className="h-5 w-5 text-brand-orange transition-transform duration-300 group-open:rotate-180 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 bg-gray-50/50">
                        Лучше всего за сутки (24 часа). Это гарантирует наличие свободной машины на нужное вам время. В сезон (лето) рекомендуем звонить за 2-3 дня.
                    </div>
                </details>
                <details className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <summary className="flex justify-between items-center cursor-pointer p-6 bg-white hover:bg-gray-50 transition-colors">
                        <span className="font-bold text-brand-dark text-lg pr-4">Какой бетон нужен для фундамента дома?</span>
                        <svg className="h-5 w-5 text-brand-orange transition-transform duration-300 group-open:rotate-180 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 bg-gray-50/50">
                        Для ленточного фундамента легкого дома (дерево, блок) обычно используют М250-М300. Для тяжелого каменного дома или плитного фундамента — М300-М350. Лучше проконсультироваться с нашим технологом.
                    </div>
                </details>
                <details className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <summary className="flex justify-between items-center cursor-pointer p-6 bg-white hover:bg-gray-50 transition-colors">
                        <span className="font-bold text-brand-dark text-lg pr-4">Даете ли вы время на разгрузку?</span>
                        <svg className="h-5 w-5 text-brand-orange transition-transform duration-300 group-open:rotate-180 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 bg-gray-50/50">
                        Да, в стоимость доставки включен 1 час (60 минут) на разгрузку миксера. Дальнейший простой оплачивается отдельно (обычно 1500р/час).
                    </div>
                </details>
                 <details className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <summary className="flex justify-between items-center cursor-pointer p-6 bg-white hover:bg-gray-50 transition-colors">
                        <span className="font-bold text-brand-dark text-lg pr-4">Можно ли добавить воду в бетон на объекте?</span>
                        <svg className="h-5 w-5 text-brand-orange transition-transform duration-300 group-open:rotate-180 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 bg-gray-50/50">
                        Категорически не рекомендуем! Добавление воды нарушает водоцементное соотношение и резко снижает марку прочности бетона. Если нужна подвижность, мы добавляем пластификаторы на заводе.
                    </div>
                </details>
            </div>
        </div>
    </section>

    {/* <!-- DELIVERY BANNER (Static) --> */}
    <section id="delivery" className="bg-brand-blue py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
           <h2 className="text-3xl font-black text-white mb-6 uppercase">Зона доставки</h2>
           <p className="text-blue-100 text-lg max-w-3xl mx-auto mb-8">
              Подольск, Климовск, Щербинка, Домодедово, Чехов, Видное, Троицк и другие населенные пункты в радиусе 50 км от завода.
           </p>
           <div className="bg-white p-2 rounded-xl inline-block shadow-2xl">
              <div className="bg-gray-200 w-full md:w-[800px] h-[400px] rounded-lg flex items-center justify-center text-gray-500 font-bold text-xl">
                 Интерактивная карта зоны доставки
              </div>
           </div>
        </div>
    </section>

    </>
  )
};

export default Home;