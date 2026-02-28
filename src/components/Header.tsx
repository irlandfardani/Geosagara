import React from 'react';
import { MapPin, Waves, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface HeaderProps {
  coordinates: { lat: number; lng: number };
}

export function Header({ coordinates }: HeaderProps) {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200">
            <Waves size={24} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Geo Sagara Tide Gauge Dashboard</h1>
            <div className="flex items-center gap-4 mt-0.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin size={14} className="text-blue-500" />
                <span>PT. AMNT: {coordinates.lat.toFixed(6)}, {coordinates.lng.toFixed(6)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg border border-slate-100">
            <Clock size={16} className="text-blue-500" />
            <span className="text-sm font-semibold text-slate-700 tabular-nums">
              {format(time, 'HH:mm:ss')}
            </span>
            <span className="text-xs text-slate-400 font-medium border-l border-slate-200 pl-2">
              {format(time, 'dd MMM yyyy')}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
