'use client';

import dynamic from 'next/dynamic';
import { Flame } from 'lucide-react';

const MapaIncendios = dynamic(() => import('@/components/MapaIncendios'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[400px] items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a]">
      <div className="flex items-center gap-3">
        <Flame className="h-6 w-6 animate-pulse text-orange-500" />
        <span className="text-gray-400">Cargando mapa...</span>
      </div>
    </div>
  ),
});

interface MapaWrapperProps {
  className?: string;
  showControls?: boolean;
}

export default function MapaWrapper({ className = '', showControls = true }: MapaWrapperProps) {
  return <MapaIncendios className={className} showControls={showControls} />;
}
