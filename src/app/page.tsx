import Link from 'next/link';
import { Flame, MapPin, Newspaper, BarChart3, Heart, ArrowRight, AlertTriangle, Users, TreePine } from 'lucide-react';
import EstadisticasCard from '@/components/EstadisticasCard';
import NoticiaCard from '@/components/NoticiaCard';
import MapaWrapper from '@/components/MapaWrapper';
import type { Noticia } from '@/lib/types';

async function getNoticias(): Promise<Noticia[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/noticias`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.noticias?.slice(0, 4) || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const noticias = await getNoticias();

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#2a2a2a] bg-gradient-to-b from-red-950/30 to-[#0f0f0f]">
        <div className="absolute inset-0 bg-[url('/fire-pattern.svg')] opacity-5"></div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
              <AlertTriangle className="h-4 w-4" />
              Emergencia Activa - Enero 2026
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Incendios Forestales en{' '}
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Chile
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
              Informacion actualizada sobre los incendios forestales que afectan la zona central de Chile.
              Sigue la evolucion en tiempo real, mantente informado y descubre como ayudar.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/mapa"
                className="flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600"
              >
                <MapPin className="h-5 w-5" />
                Ver Mapa en Vivo
              </Link>
              <Link
                href="/ayuda"
                className="flex items-center gap-2 rounded-lg border border-[#3a3a3a] bg-[#1a1a1a] px-6 py-3 font-medium text-white transition-colors hover:border-orange-500/50 hover:bg-[#222]"
              >
                <Heart className="h-5 w-5 text-red-400" />
                Como Ayudar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Estadisticas Rapidas */}
      <section className="border-b border-[#2a2a2a] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <EstadisticasCard
              titulo="Focos Activos"
              valor="10+"
              subtitulo="Detectados por satelite"
              icono={Flame}
              color="red"
            />
            <EstadisticasCard
              titulo="Regiones Afectadas"
              valor="4"
              subtitulo="Valparaiso, O'Higgins, Maule, BioBio"
              icono={MapPin}
              color="orange"
            />
            <EstadisticasCard
              titulo="Hectareas Afectadas"
              valor="8,000+"
              subtitulo="Estimacion preliminar"
              icono={TreePine}
              color="yellow"
            />
            <EstadisticasCard
              titulo="Personas Evacuadas"
              valor="16,000+"
              subtitulo="En albergues temporales"
              icono={Users}
              color="blue"
            />
          </div>
        </div>
      </section>

      {/* Mapa y Noticias */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Mapa */}
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Mapa de Incendios</h2>
                <Link
                  href="/mapa"
                  className="flex items-center gap-1 text-sm text-orange-400 hover:text-orange-300"
                >
                  Ver mapa completo <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <MapaWrapper showControls={false} className="h-[400px]" />
            </div>

            {/* Ultimas Noticias */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                  <Newspaper className="h-5 w-5 text-orange-500" />
                  Ultimas Noticias
                </h2>
                <Link
                  href="/noticias"
                  className="flex items-center gap-1 text-sm text-orange-400 hover:text-orange-300"
                >
                  Ver todas <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                {noticias.length > 0 ? (
                  noticias.map((noticia) => (
                    <NoticiaCard key={noticia.id} noticia={noticia} compact />
                  ))
                ) : (
                  <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6 text-center">
                    <Newspaper className="mx-auto h-8 w-8 text-gray-500" />
                    <p className="mt-2 text-sm text-gray-400">
                      Configura tus API keys para ver noticias en vivo
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enlaces Rapidos */}
      <section className="border-t border-[#2a2a2a] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">Acceso Rapido</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/noticias"
              className="group flex flex-col items-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 text-center transition-all hover:border-orange-500/50 hover:bg-[#222]"
            >
              <Newspaper className="mb-4 h-10 w-10 text-orange-500 transition-transform group-hover:scale-110" />
              <h3 className="font-semibold text-white">Noticias</h3>
              <p className="mt-1 text-sm text-gray-400">Ultimas actualizaciones</p>
            </Link>

            <Link
              href="/mapa"
              className="group flex flex-col items-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 text-center transition-all hover:border-orange-500/50 hover:bg-[#222]"
            >
              <MapPin className="mb-4 h-10 w-10 text-orange-500 transition-transform group-hover:scale-110" />
              <h3 className="font-semibold text-white">Mapa en Vivo</h3>
              <p className="mt-1 text-sm text-gray-400">Focos activos satelitales</p>
            </Link>

            <Link
              href="/estadisticas"
              className="group flex flex-col items-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 text-center transition-all hover:border-orange-500/50 hover:bg-[#222]"
            >
              <BarChart3 className="mb-4 h-10 w-10 text-orange-500 transition-transform group-hover:scale-110" />
              <h3 className="font-semibold text-white">Estadisticas</h3>
              <p className="mt-1 text-sm text-gray-400">Datos y graficos</p>
            </Link>

            <Link
              href="/ayuda"
              className="group flex flex-col items-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 text-center transition-all hover:border-orange-500/50 hover:bg-[#222]"
            >
              <Heart className="mb-4 h-10 w-10 text-red-500 transition-transform group-hover:scale-110" />
              <h3 className="font-semibold text-white">Como Ayudar</h3>
              <p className="mt-1 text-sm text-gray-400">Donaciones y voluntariado</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Numeros de Emergencia */}
      <section className="border-t border-[#2a2a2a] bg-gradient-to-b from-[#0f0f0f] to-red-950/20 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-red-500/30 bg-red-950/30 p-8">
            <h2 className="mb-6 text-center text-2xl font-bold text-white">Numeros de Emergencia</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-[#1a1a1a] p-4 text-center">
                <p className="text-3xl font-bold text-red-400">132</p>
                <p className="mt-1 text-sm text-gray-400">Bomberos</p>
              </div>
              <div className="rounded-lg bg-[#1a1a1a] p-4 text-center">
                <p className="text-3xl font-bold text-blue-400">131</p>
                <p className="mt-1 text-sm text-gray-400">Ambulancia (SAMU)</p>
              </div>
              <div className="rounded-lg bg-[#1a1a1a] p-4 text-center">
                <p className="text-3xl font-bold text-green-400">133</p>
                <p className="mt-1 text-sm text-gray-400">Carabineros</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
