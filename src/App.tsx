import React, { useState, useMemo, useEffect } from 'react';
import { 
  TideChart, 
  StatsCards, 
  TideMap, 
  WeatherCard, 
  AnalysisCard, 
  ExportButtons,
  Header 
} from './components';
import { tideData, TidePoint } from './data/tideData';
import { 
  subDays, 
  addDays, 
  isWithinInterval, 
  startOfDay, 
  endOfDay, 
  parseISO,
  format,
  addHours,
  subHours,
  isAfter,
  isBefore
} from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import DatePicker from 'react-datepicker';
import { Calendar } from 'lucide-react';

// Coordinates for PT. Amman Mineral Nusa Tenggara (AMNT)
const COORDINATES = {
  lat: -8.897818793352805,
  lng: 116.74485425808592
};

export default function App() {
  // Simulated "current time" to match the data range (Dec 1, 2026)
  const [now, setNow] = useState(new Date(2026, 11, 1, 12, 0)); 
  
  // Date range for filtering
  const [dateRange, setDateRange] = useState<{ start: Date; end: Date }>({
    start: subDays(new Date(2026, 11, 1, 12, 0), 3),
    end: addDays(new Date(2026, 11, 1, 12, 0), 4)
  });

  // Filtered data based on date range
  const filteredData = useMemo(() => {
    return tideData.filter(point => {
      const pointDate = parseISO(point.date);
      return isWithinInterval(pointDate, {
        start: startOfDay(dateRange.start),
        end: endOfDay(dateRange.end)
      });
    });
  }, [dateRange]);

  // Current, past, and future heights
  const currentHeight = useMemo(() => {
    const closest = tideData.reduce((prev, curr) => {
      const prevDiff = Math.abs(parseISO(prev.date).getTime() - now.getTime());
      const currDiff = Math.abs(parseISO(curr.date).getTime() - now.getTime());
      return currDiff < prevDiff ? curr : prev;
    });
    return closest;
  }, [now]);

  const heightOneHourAgo = useMemo(() => {
    const target = subHours(now, 1);
    const closest = tideData.reduce((prev, curr) => {
      const prevDiff = Math.abs(parseISO(prev.date).getTime() - target.getTime());
      const currDiff = Math.abs(parseISO(curr.date).getTime() - target.getTime());
      return currDiff < prevDiff ? curr : prev;
    });
    return closest;
  }, [now]);

  const heightOneHourAhead = useMemo(() => {
    const target = addHours(now, 1);
    const closest = tideData.reduce((prev, curr) => {
      const prevDiff = Math.abs(parseISO(prev.date).getTime() - target.getTime());
      const currDiff = Math.abs(parseISO(curr.date).getTime() - target.getTime());
      return currDiff < prevDiff ? curr : prev;
    });
    return closest;
  }, [now]);

  // Next high and low tides
  const nextTides = useMemo(() => {
    const futureData = tideData.filter(p => isAfter(parseISO(p.date), now));
    if (futureData.length < 2) return { high: null, low: null };

    let nextHigh = null;
    let nextLow = null;

    for (let i = 1; i < futureData.length - 1; i++) {
      const prev = futureData[i - 1];
      const curr = futureData[i];
      const next = futureData[i + 1];

      if (curr.height > prev.height && curr.height > next.height && !nextHigh) {
        nextHigh = curr;
      }
      if (curr.height < prev.height && curr.height < next.height && !nextLow) {
        nextLow = curr;
      }
      if (nextHigh && nextLow) break;
    }

    return { high: nextHigh, low: nextLow };
  }, [now]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-12">
      <Header coordinates={COORDINATES} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Top Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCards 
            current={currentHeight} 
            past={heightOneHourAgo} 
            future={heightOneHourAhead}
            nextTides={nextTides}
            now={now}
          />
          <WeatherCard />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-800">
                    Data Pasang Surut PT. Amman Mineral Nusa Tenggara (AMNT)
                  </h2>
                  <p className="text-sm text-slate-500">
                    Lat: {COORDINATES.lat.toFixed(6)}, Lng: {COORDINATES.lng.toFixed(6)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
                    <Calendar size={14} className="text-slate-400" />
                    <DatePicker
                      selected={dateRange.start}
                      onChange={(date) => date && setDateRange(prev => ({ ...prev, start: date }))}
                      selectsStart
                      startDate={dateRange.start}
                      endDate={dateRange.end}
                      className="bg-transparent text-xs font-medium w-20 focus:outline-none"
                      dateFormat="dd/MM/yy"
                    />
                    <span className="text-slate-300">-</span>
                    <DatePicker
                      selected={dateRange.end}
                      onChange={(date) => date && setDateRange(prev => ({ ...prev, end: date }))}
                      selectsEnd
                      startDate={dateRange.start}
                      endDate={dateRange.end}
                      minDate={dateRange.start}
                      className="bg-transparent text-xs font-medium w-20 focus:outline-none"
                      dateFormat="dd/MM/yy"
                    />
                  </div>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => setDateRange({ start: subDays(now, 1), end: addDays(now, 1) })}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      Harian
                    </button>
                    <button 
                      onClick={() => setDateRange({ start: subDays(now, 3), end: addDays(now, 4) })}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      Mingguan
                    </button>
                    <button 
                      onClick={() => setDateRange({ start: subDays(now, 15), end: addDays(now, 15) })}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      Bulanan
                    </button>
                  </div>
                </div>
              </div>

              <TideChart 
                data={filteredData} 
                now={now}
                onRangeChange={(start, end) => setDateRange({ start, end })}
                currentRange={dateRange}
              />
            </motion.div>

            <AnalysisCard current={currentHeight} nextTides={nextTides} now={now} />
          </div>

          {/* Sidebar Section */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
            >
              <div className="p-4 border-bottom border-slate-100 bg-slate-50/50">
                <h3 className="font-semibold text-slate-800">Lokasi Pengamatan</h3>
                <p className="text-xs text-slate-500">PT. Amman Mineral Nusa Tenggara (AMNT)</p>
              </div>
              <div className="h-[400px]">
                <TideMap coordinates={COORDINATES} currentData={currentHeight} />
              </div>
            </motion.div>

            <ExportButtons 
              data={filteredData} 
              coordinates={COORDINATES} 
              currentRange={dateRange}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
