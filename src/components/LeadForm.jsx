"use client"
import { useState } from "react";
import { ArrowRight, Check } from 'lucide-react';
import ClientContactForm from "./ClientContactsForm";
const LeadForm = () => {
  const [formState, setFormState] = useState({ phone: '', name: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Ваша заявка принята! Оператор свяжется с вами в течение 5 минут для уточнения деталей доставки.");
    setFormState({ phone: '', name: '' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-t-4 border-brand-orange animate-slide-in-right">
        <div className="text-center mb-6">
            <h3 className="font-display text-2xl font-bold text-gray-900 uppercase">Расчет стоимости</h3>
            <p className="text-gray-500 text-sm mt-1">Ответим за 5 минут с итоговой ценой</p>
        </div>
        
        <ClientContactForm />
    </div>
  );
};

export default LeadForm;