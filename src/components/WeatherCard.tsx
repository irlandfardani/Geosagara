import React from 'react';
import { Sun, Cloud, CloudRain, Wind, Thermometer, Droplets, CloudSun, CloudLightning } from 'lucide-react';

export function WeatherCard() {
  // Mock weather data based on Windy.com style
  const weather = {
    current: {
      temp: 28,
      condition: 'Cerah Berawan',
      wind: 12,
      humidity: 78,
      icon: <CloudSun className="text-amber-400" size={40} />
    },
    forecast: [
      { time: '15:00', temp: 29, icon: <Sun className="text-amber-500" size={24} />, condition: 'Cerah' },
      { time: '18:00', temp: 27, icon: <Cloud className="text-slate-400" size={24} />, condition: 'Berawan' },
      { time: '21:00', temp: 26, icon: <CloudRain className="text-blue-400" size={24} />, condition: 'Hujan Ringan' },
      { time: '00:00', temp: 25, icon: <CloudLightning className="text-indigo-400" size={24} />, condition: 'Hujan Petir' },
    ]
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600 shadow-sm">
          <Sun size={20} className="animate-pulse" />
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          <Wind size={12} />
          <span>Windy.com Forecast</span>
        </div>
      </div>
      
      <div className="flex items-center gap-5">
        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
          {weather.current.icon}
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Weather</p>
          <p className="text-sm font-semibold text-slate-800">{weather.current.condition}</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{weather.current.temp}</h3>
            <span className="text-lg font-medium text-slate-400">°C</span>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-4 gap-3 border-t border-slate-50 pt-6">
        {weather.forecast.map((f, i) => (
          <div key={i} className="flex flex-col items-center gap-2 group cursor-help">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{f.time}</p>
            <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-slate-100 transition-colors">
              {f.icon}
            </div>
            <p className="text-xs font-black text-slate-800">{f.temp}°C</p>
            <div className="hidden group-hover:block absolute mt-20 bg-slate-800 text-white text-[8px] px-2 py-1 rounded whitespace-nowrap z-10">
              {f.condition}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
