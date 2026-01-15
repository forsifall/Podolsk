export default function DeliveryPage() {
    return (
        <>
             {/* <!-- DELIVERY BANNER (Static) --> */}
    <section style={{paddingTop: "160px"}} id="delivery" className="bg-brand-blue py-16 relative overflow-hidden">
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
}