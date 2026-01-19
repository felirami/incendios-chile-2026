'use client';

import dynamic from 'next/dynamic';
import { MapPin, Flame, ExternalLink, Info } from 'lucide-react';
import Link from 'next/link';

// Cargar mapa dinamicamente (solo en cliente)
const MapaIncendios = dynamic(() => import('@/components/MapaIncendios'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[600px] items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a]">
      <div className="flex items-center gap-3">
        <Flame className="h-6 w-6 animate-pulse text-orange-500" />
        <span className="text-gray-400">Cargando mapa...</span>
      </div>
    </div>
  ),
});

export default function MapaPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <MapPin className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-white">Mapa de Incendios</h1>
          </div>
          <p className="mt-2 text-gray-400">
            Visualizacion en tiempo real de focos de incendio detectados por satelite
          </p>
        </div>

        {/* Mapa Principal */}
        <MapaIncendios className="mb-8 h-[600px]" />

        {/* Informacion adicional */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Sobre los datos */}
          <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Info className="h-5 w-5 text-blue-400" />
              <h2 className="text-lg font-semibold text-white">Sobre los Datos</h2>
            </div>
            <div className="space-y-4 text-sm text-gray-400">
              <p>
                Los focos de incendio mostrados son detectados por los satelites <strong className="text-white">VIIRS</strong> (Visible Infrared Imaging Radiometer Suite) de la NASA, que orbitan la Tierra y detectan anomalias termicas.
              </p>
              <p>
                <strong className="text-white">Confianza:</strong> Indica la probabilidad de que la deteccion corresponda a un incendio real. Los valores altos (rojo) son mas confiables.
              </p>
              <p>
                <strong className="text-white">FRP (Fire Radiative Power):</strong> Mide la intensidad del fuego en megawatts. Mayor FRP indica un incendio mas intenso.
              </p>
              <p>
                Los datos se actualizan cada 12 horas aproximadamente, dependiendo de las pasadas del satelite.
              </p>
            </div>
          </div>

          {/* Enlaces a fuentes oficiales */}
          <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-400" />
              <h2 className="text-lg font-semibold text-white">Fuentes Oficiales</h2>
            </div>
            <div className="space-y-3">
              <a
                href="https://firms.modaps.eosdis.nasa.gov/map/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#2a2a2a] bg-[#222] p-4 transition-colors hover:border-orange-500/50"
              >
                <div>
                  <p className="font-medium text-white">NASA FIRMS</p>
                  <p className="text-sm text-gray-400">Mapa global de incendios de la NASA</p>
                </div>
                <ExternalLink className="h-5 w-5 text-gray-500" />
              </a>

              <a
                href="https://www.arcgis.com/apps/dashboards/41ee3c691359437aa9df2a09d7f6124e"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#2a2a2a] bg-[#222] p-4 transition-colors hover:border-orange-500/50"
              >
                <div>
                  <p className="font-medium text-white">CONAF - Boton Rojo</p>
                  <p className="text-sm text-gray-400">Dashboard oficial de incendios forestales</p>
                </div>
                <ExternalLink className="h-5 w-5 text-gray-500" />
              </a>

              <a
                href="https://senapred.cl/informate/alertas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#2a2a2a] bg-[#222] p-4 transition-colors hover:border-orange-500/50"
              >
                <div>
                  <p className="font-medium text-white">SENAPRED - Alertas</p>
                  <p className="text-sm text-gray-400">Alertas oficiales de emergencia</p>
                </div>
                <ExternalLink className="h-5 w-5 text-gray-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Advertencia */}
        <div className="mt-8 rounded-xl border border-amber-500/30 bg-amber-950/30 p-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <Info className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-300">Importante</h3>
              <p className="mt-1 text-sm text-amber-200/80">
                Este mapa es solo informativo y puede tener un retraso de varias horas respecto a la situacion real. 
                Para informacion oficial y actualizada, consulte los canales de CONAF y SENAPRED. 
                En caso de emergencia, llame al 132 (Bomberos) o evacue siguiendo las instrucciones de las autoridades.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
