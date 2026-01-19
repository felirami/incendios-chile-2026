import { ExternalLink, Calendar, Newspaper } from 'lucide-react';
import type { Noticia } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

interface NoticiaCardProps {
  noticia: Noticia;
  compact?: boolean;
}

export default function NoticiaCard({ noticia, compact = false }: NoticiaCardProps) {
  const fechaFormateada = (() => {
    try {
      return format(parseISO(noticia.fechaPublicacion), "d 'de' MMMM, HH:mm", { locale: es });
    } catch {
      return noticia.fechaPublicacion;
    }
  })();

  if (compact) {
    return (
      <a
        href={noticia.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-4 transition-all hover:border-orange-500/50 hover:bg-[#222]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="line-clamp-2 font-medium text-white group-hover:text-orange-400">
              {noticia.titulo}
            </h3>
            <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Newspaper className="h-3 w-3" />
                {noticia.fuente}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {fechaFormateada}
              </span>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 flex-shrink-0 text-gray-500 group-hover:text-orange-400" />
        </div>
      </a>
    );
  }

  return (
    <a
      href={noticia.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] transition-all hover:border-orange-500/50 hover:bg-[#222]"
    >
      {/* Imagen */}
      {noticia.urlImagen ? (
        <div className="relative h-48 w-full overflow-hidden bg-[#222]">
          <img
            src={noticia.urlImagen}
            alt={noticia.titulo}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      ) : (
        <div className="flex h-32 w-full items-center justify-center bg-gradient-to-br from-orange-900/30 to-red-900/30">
          <Newspaper className="h-12 w-12 text-orange-500/50" />
        </div>
      )}

      {/* Contenido */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-orange-500/20 px-2.5 py-0.5 text-xs font-medium text-orange-400">
            {noticia.fuente}
          </span>
        </div>

        <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-white group-hover:text-orange-400">
          {noticia.titulo}
        </h3>

        <p className="mb-4 line-clamp-3 flex-1 text-sm text-gray-400">
          {noticia.descripcion}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {fechaFormateada}
          </span>
          <span className="flex items-center gap-1 text-orange-400 group-hover:underline">
            Leer mas <ExternalLink className="h-3 w-3" />
          </span>
        </div>
      </div>
    </a>
  );
}
