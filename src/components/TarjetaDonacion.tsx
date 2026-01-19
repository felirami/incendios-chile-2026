import { ExternalLink, Phone, Heart, Users, Shield, Info } from 'lucide-react';
import type { OrganizacionAyuda } from '@/lib/types';

interface TarjetaDonacionProps {
  organizacion: OrganizacionAyuda;
}

export default function TarjetaDonacion({ organizacion }: TarjetaDonacionProps) {
  const tipoConfig = {
    donacion: {
      icon: Heart,
      color: 'text-red-400 bg-red-500/20 border-red-500/30',
      label: 'Donaciones',
    },
    voluntariado: {
      icon: Users,
      color: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
      label: 'Voluntariado',
    },
    emergencia: {
      icon: Shield,
      color: 'text-orange-400 bg-orange-500/20 border-orange-500/30',
      label: 'Emergencia',
    },
    informacion: {
      icon: Info,
      color: 'text-green-400 bg-green-500/20 border-green-500/30',
      label: 'Informacion',
    },
  };

  const config = tipoConfig[organizacion.tipo];
  const Icon = config.icon;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] transition-all hover:border-[#3a3a3a]">
      <div className="flex-1 p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${config.color}`}>
            <Icon className="h-3 w-3" />
            {config.label}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-semibold text-white">
          {organizacion.nombre}
        </h3>

        <p className="mb-4 text-sm text-gray-400">
          {organizacion.descripcion}
        </p>

        {organizacion.telefono && (
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-300">
            <Phone className="h-4 w-4 text-green-500" />
            <a href={`tel:${organizacion.telefono}`} className="hover:text-white">
              {organizacion.telefono}
            </a>
          </div>
        )}
      </div>

      <div className="border-t border-[#2a2a2a] p-4">
        <a
          href={organizacion.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 py-2.5 text-sm font-medium text-white transition-colors hover:bg-orange-600"
        >
          Visitar Sitio <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
