import { Flame, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Logo y descripcion */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <Flame className="h-6 w-6 text-orange-500" />
              <span className="text-lg font-bold text-white">Incendios Chile 2026</span>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Portal informativo sobre los incendios forestales en Chile durante enero de 2026.
              Informacion en tiempo real sobre focos activos, noticias y como ayudar.
            </p>
            <p className="mt-4 text-xs text-gray-500">
              Datos proporcionados por NASA FIRMS, CONAF, y medios de comunicacion chilenos.
            </p>
          </div>

          {/* Enlaces rapidos */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Enlaces Rapidos
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/noticias" className="text-sm text-gray-300 hover:text-white">
                  Ultimas Noticias
                </Link>
              </li>
              <li>
                <Link href="/mapa" className="text-sm text-gray-300 hover:text-white">
                  Mapa de Incendios
                </Link>
              </li>
              <li>
                <Link href="/estadisticas" className="text-sm text-gray-300 hover:text-white">
                  Estadisticas
                </Link>
              </li>
              <li>
                <Link href="/ayuda" className="text-sm text-gray-300 hover:text-white">
                  Como Ayudar
                </Link>
              </li>
            </ul>
          </div>

          {/* Fuentes oficiales */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Fuentes Oficiales
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="https://www.conaf.cl/incendios/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-gray-300 hover:text-white"
                >
                  CONAF <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://senapred.cl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-gray-300 hover:text-white"
                >
                  SENAPRED <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://firms.modaps.eosdis.nasa.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-gray-300 hover:text-white"
                >
                  NASA FIRMS <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#2a2a2a] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-gray-500">
              Este sitio es solo informativo. En caso de emergencia llame al 132 (Bomberos) o 131 (Ambulancia).
            </p>
            <div className="flex gap-4 text-xs text-gray-500">
              <span>Actualizado: Enero 2026</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
