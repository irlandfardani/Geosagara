import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
  Brush
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { TidePoint } from '../data/tideData';

interface TideChartProps {
  data: TidePoint[];
  now: Date;
  onRangeChange: (start: Date, end: Date) => void;
  currentRange: { start: Date; end: Date };
}

export function TideChart({ data, now }: TideChartProps) {
  const chartData = data.map(p => ({
    ...p,
    timestamp: parseISO(p.date).getTime(),
    formattedDate: format(parseISO(p.date), 'dd/MM HH:mm'),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 shadow-xl rounded-lg">
          <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">
            {format(new Date(payload[0].payload.timestamp), 'dd MMM yyyy, HH:mm')}
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <p className="text-lg font-bold text-slate-800">
              {payload[0].value.toFixed(3)} <span className="text-sm font-normal text-slate-400">m</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="tide-chart-container" className="w-full h-[400px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorHeight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="timestamp" 
            type="number"
            domain={['dataMin', 'dataMax']}
            tickFormatter={(unix) => format(new Date(unix), 'dd/MM HH:mm')}
            tick={{ fontSize: 10, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
            minTickGap={30}
          />
          <YAxis 
            domain={['auto', 'auto']}
            tick={{ fontSize: 10, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => `${val}m`}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine 
            x={now.getTime()} 
            stroke="#ef4444" 
            strokeDasharray="3 3" 
            label={{ position: 'top', value: 'NOW', fill: '#ef4444', fontSize: 10, fontWeight: 'bold' }} 
          />
          <Area 
            type="monotone" 
            dataKey="height" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorHeight)" 
            animationDuration={1500}
          />
          <Brush 
            dataKey="timestamp" 
            height={30} 
            stroke="#cbd5e1" 
            tickFormatter={(unix) => format(new Date(unix), 'dd/MM')}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
