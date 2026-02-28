import React from 'react';
import { ArrowUp, ArrowDown, Waves, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { TidePoint } from '../data/tideData';

interface StatsCardsProps {
  current: TidePoint;
  past: TidePoint;
  future: TidePoint;
  nextTides: { high: TidePoint | null; low: TidePoint | null };
  now: Date;
}

export function StatsCards({ current, past, future, nextTides, now }: StatsCardsProps) {
  const isRising = future.height > current.height;

  return (
    <>
      {/* Current Height Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
            <Waves size={20} />
          </div>
          <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isRising ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {isRising ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            {isRising ? 'RISING' : 'FALLING'}
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">Current Level</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-slate-900">{current.height.toFixed(3)}</h3>
            <span className="text-lg font-medium text-slate-400">m</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-50 pt-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">-1 Hour</p>
              <p className="text-sm font-semibold text-slate-700">{past.height.toFixed(3)}m</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">+1 Hour</p>
              <p className="text-sm font-semibold text-slate-700">{future.height.toFixed(3)}m</p>
            </div>
          </div>
        </div>
      </div>

      {/* Next High Tide Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
            <TrendingUp size={20} />
          </div>
          {nextTides.high && (
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <Clock size={12} />
              <span>In {formatDistanceToNow(parseISO(nextTides.high.date))}</span>
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">Next High Tide</p>
          {nextTides.high ? (
            <>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-slate-900">{nextTides.high.height.toFixed(3)}</h3>
                <span className="text-lg font-medium text-slate-400">m</span>
              </div>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                at {format(parseISO(nextTides.high.date), 'HH:mm')}
              </p>
            </>
          ) : (
            <p className="text-slate-400 italic">Calculating...</p>
          )}
        </div>
      </div>

      {/* Next Low Tide Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
            <TrendingDown size={20} />
          </div>
          {nextTides.low && (
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <Clock size={12} />
              <span>In {formatDistanceToNow(parseISO(nextTides.low.date))}</span>
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">Next Low Tide</p>
          {nextTides.low ? (
            <>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-slate-900">{nextTides.low.height.toFixed(3)}</h3>
                <span className="text-lg font-medium text-slate-400">m</span>
              </div>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                at {format(parseISO(nextTides.low.date), 'HH:mm')}
              </p>
            </>
          ) : (
            <p className="text-slate-400 italic">Calculating...</p>
          )}
        </div>
      </div>
    </>
  );
}
