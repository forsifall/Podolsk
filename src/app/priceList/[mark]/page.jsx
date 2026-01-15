import { CONCRETE_GRADES } from '@/constants';
import { Download, FileText, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
  const categories = ['all', 'gravel', 'granite'];
  
  return categories.map(category => ({
    mark: category
  }));
}

async function getCategoryData(mark) {
  // Обработка случая 'all'
  if (!mark || mark === 'all') {
    return {
      filteredGrades: CONCRETE_GRADES,
      sectionType: 'all'
    };
  }

  const filteredGrades = CONCRETE_GRADES.filter(g => {
    if (mark === 'gravel') return g.description.toLowerCase().includes('гравий');
    if (mark === 'granite') return g.description.toLowerCase().includes('гранит');
    return true;
  });

  return {
    filteredGrades,
    sectionType: mark
  };
}

const PriceList = async ({ params }) => {
  // Получаем mark из params
  const {mark} = await params; // Деструктурируем mark из params
  
  // Если mark не передан, используем 'all' по умолчанию
  const currentMark = mark || 'all';
  
  const { filteredGrades, sectionType } = await getCategoryData(currentMark);

  return (
    <>
     <div style={{height: "100px", width: "100%", backgroundColor: "rgb(27 27 31)"}}></div>
    <section style={{paddingTop: "130px"}} id="prices" className="py-24 bg-gray-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-brand-orange font-bold tracking-widest uppercase text-xs mb-3 block">Прайс-лист 2024</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark uppercase mb-6">
            Стоимость товарного бетона
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Актуальные цены за куб с НДС 20%. Отгружаем от 1 м³. <br/>
            <span className="text-brand-orange font-bold">Скидки от объема</span> обсуждаются индивидуально.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <Link 
            href="/priceList/all"
            className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wide transition-all ${sectionType === 'all' ? 'bg-brand-dark text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
          >
            Все марки
          </Link>
          <Link
            href="/priceList/gravel"
            className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wide transition-all ${sectionType === 'gravel' ? 'bg-brand-orange text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
          >
            На Гравии
          </Link>
          <Link
            href="/priceList/granite"
            className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wide transition-all ${sectionType === 'granite' ? 'bg-brand-orange text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
          >
            На Граните
          </Link>
        </div>

        {/* ... остальной код таблицы без изменений ... */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                <tr className="bg-brand-dark text-white border-b border-gray-800">
                    <th className="p-6 text-xs font-bold uppercase tracking-wider w-[20%]">Марка / Класс</th>
                    <th className="p-6 text-xs font-bold uppercase tracking-wider w-[25%]">Характеристики</th>
                    <th className="p-6 text-xs font-bold uppercase tracking-wider w-[35%]">Назначение</th>
                    <th className="p-6 text-xs font-bold uppercase tracking-wider text-right w-[20%]">Цена (₽/м³)</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {filteredGrades.map((grade) => (
                    <tr 
                    key={grade.id} 
                    className="hover:bg-blue-50/30 transition-colors group"
                    >
                    <td className="p-6">
                        <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="font-display font-bold text-2xl text-brand-dark group-hover:text-brand-orange transition-colors">{grade.mark}</span>
                            {grade.id.includes('m300-g') && (
                                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm animate-pulse">Хит</span>
                            )}
                        </div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Класс {grade.class}</span>
                        </div>
                    </td>
                    <td className="p-6">
                        <div className="grid grid-cols-2 gap-y-1 gap-x-4 text-xs font-medium text-gray-500">
                            <div className="flex items-center gap-1.5" title="Прочность"><div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>{grade.strength}</div>
                            <div className="flex items-center gap-1.5" title="Морозостойкость"><div className="w-1.5 h-1.5 bg-blue-300 rounded-full"></div>{grade.frostResistance}</div>
                            <div className="flex items-center gap-1.5" title="Водонепроницаемость"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>{grade.waterResistance}</div>
                            <div className="flex items-center gap-1.5" title="Подвижность"><div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>{grade.mobility}</div>
                        </div>
                    </td>
                    <td className="p-6">
                        <p className="text-sm text-gray-700 leading-snug">{grade.description}</p>
                    </td>
                    <td className="p-6 text-right">
                        <div className="flex flex-col items-end gap-2">
                            <span className="font-display font-bold text-2xl text-brand-dark">{grade.price} ₽</span>
                            <a href="#calculator" className="text-xs font-bold text-brand-orange uppercase tracking-wide border-b border-brand-orange/30 hover:border-brand-orange transition-all">
                                Рассчитать
                            </a>
                        </div>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row justify-between items-center bg-brand-blue rounded-2xl p-6 md:p-8 text-white gap-6">
            <div className="flex items-center gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                    <FileText className="h-8 w-8 text-brand-orange" />
                </div>
                <div>
                    <h4 className="font-bold text-lg mb-1">Нужен полный прайс-лист?</h4>
                    <p className="text-sm text-gray-400">Скачайте PDF с ценами на раствор, доставку и АБН.</p>
                </div>
            </div>
            <button className="flex items-center gap-2 bg-white text-brand-blue font-bold px-6 py-3 rounded-xl hover:bg-brand-orange hover:text-white transition-all shadow-lg">
                <Download className="h-5 w-5" />
                Скачать прайс (PDF)
            </button>
        </div>
      </div>
    </section>
    </>
  );
};

export default PriceList;