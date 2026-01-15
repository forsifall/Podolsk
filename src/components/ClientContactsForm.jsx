"use client";
import { useState } from "react";
import {ArrowRight,Check} from "lucide-react";

export default function ClientContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/sendTelegram", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone,  name }),
    });
    alert("Отправлено!");
    setPhone("");
  };

  return (
    <>
       <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <input 
                    type="text" 
                    required
                    placeholder="Ваше имя"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none transition-all font-medium text-gray-800"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            <div>
                <input 
                    type="tel" 
                    required
                    placeholder="Номер телефона"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none transition-all font-medium text-gray-800"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
            </div>
            
            <button type="submit" className="w-full bg-brand-dark hover:bg-black text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2 uppercase tracking-wide text-sm">
                Получить расчет
                <ArrowRight className="h-4 w-4" />
            </button>
            
            <div className="flex items-start gap-2 mt-4 opacity-60">
                 <div className="mt-0.5 min-w-[12px]"><Check className="h-3 w-3 text-brand-orange" /></div>
                 <p className="text-[10px] text-gray-500 leading-tight">
                    Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных. Ваши данные в безопасности.
                 </p>
            </div>
        </form>
    </>
  );
}
