import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, LayersControl } from 'react-leaflet';
import L from 'leaflet';
import { TidePoint, tideData } from '../data/tideData';
import { format, parseISO, isSameDay } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

// Fix for default marker icon in Leaflet + React
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

interface TideMapProps {
  coordinates: { lat: number; lng: number };
  currentData: TidePoint;
}

export function TideMap({ coordinates, currentData }: TideMapProps) {
  const position: [number, number] = [coordinates.lat, coordinates.lng];

  // Get data for today for the popup chart
  const todayData = tideData.filter(p => isSameDay(parseISO(p.date), parseISO(currentData.date)));

  return (
    <div id="tide-map-container" className="w-full h-full">
      <MapContainer 
        center={position} 
        zoom={13} 
        className="w-full h-full"
        scrollWheelZoom={false}
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="Satellite View">
            <TileLayer
              attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="OpenStreetMap">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>
        </LayersControl>

        <Marker position={position}>
          <Popup className="custom-popup">
            <div className="p-2 min-w-[220px]">
              <h4 className="font-bold text-slate-800 mb-1">PT. AMNT Tide Gauge</h4>
              <p className="text-[10px] text-slate-500 mb-2">
                {coordinates.lat.toFixed(6)}, {coordinates.lng.toFixed(6)}
              </p>
              
              <div className="bg-blue-50 p-2 rounded-lg mb-3">
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Current Height</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-xl font-bold text-blue-700">
                    {currentData.height.toFixed(3)}
                  </p>
                  <span className="text-xs font-medium text-blue-400">m</span>
                </div>
                <p className="text-[10px] text-blue-400">
                  at {format(parseISO(currentData.date), 'HH:mm')}
                </p>
              </div>

              <div className="mb-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Today's Trend</p>
                <div className="h-[60px] w-full bg-slate-50 rounded border border-slate-100 p-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={todayData}>
                      <Line 
                        type="monotone" 
                        dataKey="height" 
                        stroke="#3b82f6" 
                        strokeWidth={2} 
                        dot={false} 
                      />
                      <XAxis hide dataKey="date" />
                      <YAxis hide domain={['auto', 'auto']} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <a 
                href={`https://www.windy.com/?${coordinates.lat},${coordinates.lng},11`} 
                target="_blank" 
                rel="noreferrer"
                className="block text-center py-2 bg-slate-800 text-white text-[10px] font-bold rounded-lg hover:bg-slate-700 transition-colors shadow-sm"
              >
                OPEN IN WINDY.COM
              </a>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
