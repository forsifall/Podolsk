"use client"
import React, { useState } from 'react';
import { CONCRETE_GRADES } from '@/constants';
import { Calculator as CalcIcon, Check, Truck, ArrowRight } from 'lucide-react';

const Calculator = () => {
  const [state, setState] = useState({
    length: 10,
    width: 10,
    height: 0.2,
    selectedGradeId: CONCRETE_GRADES[2].id, // Default to M200
    distance: 10,
  });

  const selectedGrade = CONCRETE_GRADES.find(g => g.id === state.selectedGradeId) || CONCRETE_GRADES[0];
  
  const volume = parseFloat((state.length * state.width * state.height).toFixed(2));
  const materialCost = volume * selectedGrade.price;
  
  const minDeliveryCost = 3500;
  const deliveryRatePerKm = 60; 
  
  let deliveryCostTotal = 0;

  if (state.distance > 0) {
      const baseDelivery = Math.max(volume, 5) * 600; 
      const distanceSurcharge = Math.max(0, state.distance - 15) * deliveryRatePerKm * Math.max(volume, 5);
      deliveryCostTotal = Math.max(minDeliveryCost, baseDelivery + distanceSurcharge);
  }

  const totalCost = materialCost + deliveryCostTotal;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState(prev => ({
      ...prev,
      [name]: name === 'selectedGradeId' ? value : parseFloat(value) || 0
    }));
  };

  return (

            
         <>


            {/* Calculator Card */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="p-8 space-y-8">
                    {/* Inputs */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-500 uppercase">Длина (м)</label>
                             <input type="number" name="length" value={state.length} onChange={handleChange} className="w-full bg-gray-100 border-0 rounded-lg p-3 font-bold text-brand-dark focus:ring-2 focus:ring-brand-orange" />
                        </div>
                        <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-500 uppercase">Ширина (м)</label>
                             <input type="number" name="width" value={state.width} onChange={handleChange} className="w-full bg-gray-100 border-0 rounded-lg p-3 font-bold text-brand-dark focus:ring-2 focus:ring-brand-orange" />
                        </div>
                        <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-500 uppercase">Высота (м)</label>
                             <input type="number" name="height" value={state.height} onChange={handleChange} className="w-full bg-gray-100 border-0 rounded-lg p-3 font-bold text-brand-dark focus:ring-2 focus:ring-brand-orange" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase">Марка бетона</label>
                        <select name="selectedGradeId" value={state.selectedGradeId} onChange={handleChange} className="w-full bg-gray-100 border-0 rounded-lg p-3 font-bold text-brand-dark focus:ring-2 focus:ring-brand-orange">
                            {CONCRETE_GRADES.map((grade) => (
                                <option key={grade.id} value={grade.id}>{grade.mark} ({grade.description}) - {grade.price} ₽</option>
                            ))}
                        </select>
                    </div>

                     <div className="space-y-2">
                         <div className="flex justify-between">
                            <label className="text-xs font-bold text-gray-500 uppercase">Расстояние доставки</label>
                            <span className="text-xs font-bold text-brand-orange">{state.distance} км</span>
                         </div>
                        <input type="range" name="distance" min="0" max="100" value={state.distance} onChange={handleChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-orange" />
                    </div>

                    {/* Totals */}
                    <div className="bg-brand-gray/50 rounded-xl p-6 border border-gray-100">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-500 text-sm">Объем бетона:</span>
                            <span className="font-bold text-brand-dark">{volume} м³</span>
                        </div>
                        <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                            <span className="text-gray-500 text-sm">Стоимость с доставкой:</span>
                            <span className="font-bold text-brand-dark">≈ {totalCost.toLocaleString('ru-RU')} ₽</span>
                        </div>
                        <button className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wide">
                            Оформить заявку
                            <ArrowRight className="h-5 w-5" />
                        </button>
                         <p className="text-center text-xs text-gray-400 mt-3">
                            * Расчет приблизительный. Точную стоимость озвучит диспетчер.
                        </p>
                    </div>
                </div>
            </div>
</>
  );
};

export default Calculator;