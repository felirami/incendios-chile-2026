'use client';

import { AlertTriangle, X, Info, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Alerta } from '@/lib/types';

interface AlertaBannerProps {
  alerta?: Alerta;
}

const alertaDefault: Alerta = {
  id: '1',
  tipo: 'emergencia',
  titulo: 'Estado de Catastrofe en Region de Valparaiso',
  descripcion: 'Se mantiene el estado de catastrofe. Siga las instrucciones de autoridades locales.',
  fecha: new Date().toISOString(),
  activa: true,
};

export default function AlertaBanner({ alerta = alertaDefault }: AlertaBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isVisible || !alerta.activa) return null;

  const bgColor = {
    emergencia: 'bg-red-900/90 border-red-700',
    alerta: 'bg-amber-900/90 border-amber-700',
    informacion: 'bg-blue-900/90 border-blue-700',
  }[alerta.tipo];

  const Icon = {
    emergencia: AlertTriangle,
    alerta: Bell,
    informacion: Info,
  }[alerta.tipo];

  const iconColor = {
    emergencia: 'text-red-400',
    alerta: 'text-amber-400',
    informacion: 'text-blue-400',
  }[alerta.tipo];

  return (
    <div
      className={`animate-slide-down border-b ${bgColor}`}
      role="alert"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Icon className={`h-5 w-5 flex-shrink-0 ${iconColor}`} />
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
              <span className="font-semibold text-white">{alerta.titulo}</span>
              <span className="text-sm text-gray-300">{alerta.descripcion}</span>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="flex-shrink-0 rounded-lg p-1 text-gray-400 hover:bg-white/10 hover:text-white"
            aria-label="Cerrar alerta"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
