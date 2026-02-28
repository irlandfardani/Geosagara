import React from 'react';
import { Info, AlertCircle, CheckCircle2, TrendingUp, TrendingDown } from 'lucide-react';
import { TidePoint } from '../data/tideData';
import { format, parseISO, formatDistanceToNow } from 'date-fns';

interface AnalysisCardProps {
  current: TidePoint;
  nextTides: { high: TidePoint | null; low: TidePoint | null };
  now: Date;
}

export function AnalysisCard({ current, nextTides, now }: AnalysisCardProps) {
  const isRising = nextTides.high && nextTides.low ? 
    parseISO(nextTides.high.date).getTime() < parseISO(nextTides.low.date).getTime() : 
    false;

  const analysis = () => {
    if (!nextTides.high || !nextTides.low) return "Analyzing tide patterns...";

    const highTime = parseISO(nextTides.high.date);
    const lowTime = parseISO(nextTides.low.date);

    if (isRising) {
      return `Tide is currently rising towards a high of ${nextTides.high.height.toFixed(3)}m, expected in ${formatDistanceToNow(highTime)}. This is a good time for deep-draft vessel operations.`;
    } else {
      return `Tide is currently falling towards a low of ${nextTides.low.height.toFixed(3)}m, expected in ${formatDistanceToNow(lowTime)}. Caution is advised for shallow-water operations.`;
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
          <Info size={18} />
        </div>
        <h3 className="font-bold text-slate-800">Automatic Tide Analysis</h3>
      </div>
      
      <div className="flex gap-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
        <div className={`p-2 rounded-full h-fit ${isRising ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
          {isRising ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800 mb-1">
            {isRising ? 'Rising Tide Phase' : 'Falling Tide Phase'}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {analysis()}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-100">
          <CheckCircle2 size={16} className="text-emerald-500" />
          <p className="text-xs font-medium text-slate-600">Sensors operating normally</p>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-100">
          <AlertCircle size={16} className="text-amber-500" />
          <p className="text-xs font-medium text-slate-600">Last calibration: 2 days ago</p>
        </div>
      </div>
    </div>
  );
}
