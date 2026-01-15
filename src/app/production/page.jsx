export default function ProductionFactory() {
    return (
        <>
        {/* <!-- FEATURES (Static) --> */}

        <div style={{height: "100px", width: "100%", backgroundColor: "rgb(27 27 31)"}}></div>

<section style={{paddingTop: "160px"}} className="py-24 bg-white" id="production">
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
        </>
    )
}