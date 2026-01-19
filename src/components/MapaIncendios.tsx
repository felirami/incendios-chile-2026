'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { RefreshCw, Flame, AlertCircle } from 'lucide-react';
import type { FocoIncendio } from '@/lib/types';
import 'leaflet/dist/leaflet.css';

// Componente para ajustar la vista del mapa
function MapController({ focos }: { focos: FocoIncendio[] }) {
  const map = useMap();

  useEffect(() => {
    if (focos.length > 0) {
      const bounds = focos.map(f => [f.latitude, f.longitude] as [number, number]);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    }
  }, [focos, map]);

  return null;
}

interface MapaIncendiosProps {
  className?: string;
  showControls?: boolean;
}

export default function MapaIncendios({ className = '', showControls = true }: MapaIncendiosProps) {
  const [focos, setFocos] = useState<FocoIncendio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ultimaActualizacion, setUltimaActualizacion] = useState<string | null>(null);

  const fetchFocos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/incendios');
      if (!res.ok) throw new Error('Error al cargar datos');
      const data = await res.json();
      setFocos(data.focos || []);
      setUltimaActualizacion(data.ultimaActualizacion);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFocos();
    // Actualizar cada 10 minutos
    const interval = setInterval(fetchFocos, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Centro de la Region de Valparaiso
  const centerPosition: [number, number] = [-33.0458, -71.6197];

  const getColor = (confidence: string | number) => {
    const conf = typeof confidence === 'string' ? parseInt(confidence) : confidence;
    if (conf >= 80) return '#ef4444'; // Rojo - alta confianza
    if (conf >= 50) return '#f97316'; // Naranja - media confianza
    return '#eab308'; // Amarillo - baja confianza
  };

  const getRadius = (frp: number) => {
    // Fire Radiative Power - mayor FRP = incendio mas intenso
    if (frp >= 100) return 12;
    if (frp >= 50) return 9;
    if (frp >= 20) return 7;
    return 5;
  };

  return (
    <div className={`relative overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] ${className}`}>
      {/* Header */}
      {showControls && (
        <div className="flex items-center justify-between border-b border-[#2a2a2a] px-4 py-3">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <h2 className="font-semibold text-white">Focos de Incendio Activos</h2>
            <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-xs font-medium text-orange-400">
              {focos.length} detectados
            </span>
          </div>
          <button
            onClick={fetchFocos}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-[#2a2a2a] px-3 py-1.5 text-sm text-gray-300 transition-colors hover:bg-[#3a3a3a] hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
        </div>
      )}

      {/* Mapa */}
      <div className="relative h-[500px] w-full">
        {error ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-gray-400">
            <AlertCircle className="h-12 w-12 text-red-500" />
            <p>{error}</p>
            <button
              onClick={fetchFocos}
              className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
            >
              Reintentar
            </button>
          </div>
        ) : (
          <MapContainer
            center={centerPosition}
            zoom={7}
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {focos.map((foco, index) => (
              <CircleMarker
                key={`${foco.latitude}-${foco.longitude}-${index}`}
                center={[foco.latitude, foco.longitude]}
                radius={getRadius(foco.frp)}
                pathOptions={{
                  color: getColor(foco.confidence),
                  fillColor: getColor(foco.confidence),
                  fillOpacity: 0.7,
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="text-sm">
                    <p className="font-semibold">Foco de Incendio</p>
                    <p>Confianza: {foco.confidence}%</p>
                    <p>Intensidad (FRP): {foco.frp?.toFixed(1) || 'N/A'} MW</p>
                    <p>Satelite: {foco.satellite}</p>
                    <p>Fecha: {foco.acq_date}</p>
                    <p>Hora: {foco.acq_time}</p>
                    <p className="text-xs text-gray-500">
                      {foco.latitude.toFixed(4)}, {foco.longitude.toFixed(4)}
                    </p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}

            <MapController focos={focos} />
          </MapContainer>
        )}

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="flex items-center gap-3 rounded-lg bg-[#1a1a1a] px-4 py-3">
              <RefreshCw className="h-5 w-5 animate-spin text-orange-500" />
              <span className="text-gray-300">Cargando datos satelitales...</span>
            </div>
          </div>
        )}
      </div>

      {/* Leyenda */}
      {showControls && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2a2a2a] px-4 py-3">
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
            <span className="font-medium text-gray-300">Confianza:</span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-500"></span> Alta (&gt;80%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-orange-500"></span> Media (50-80%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-yellow-500"></span> Baja (&lt;50%)
            </span>
          </div>
          {ultimaActualizacion && (
            <span className="text-xs text-gray-500">
              Ultima actualizacion: {new Date(ultimaActualizacion).toLocaleString('es-CL')}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
