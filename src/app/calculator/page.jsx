import Calculator from "@/components/Calculator"
import { Truck } from "lucide-react"

export default function CalculatorPage() {
    return (
        <>
             {/* <!-- CALCULATOR ISLAND --> */}
        <section style={{paddingTop: "160px"}} id="calculator" className="py-24 bg-brand-dark relative overflow-hidden">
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
        </>
    )
}