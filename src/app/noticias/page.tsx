'use client';

import { useState, useEffect } from 'react';
import { Newspaper, RefreshCw, Search, Filter, AlertCircle } from 'lucide-react';
import NoticiaCard from '@/components/NoticiaCard';
import type { Noticia } from '@/lib/types';

export default function NoticiasPage() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [fuenteSeleccionada, setFuenteSeleccionada] = useState<string>('todas');
  const [fuentes, setFuentes] = useState<string[]>([]);

  const fetchNoticias = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/noticias');
      if (!res.ok) throw new Error('Error al cargar noticias');
      const data = await res.json();
      setNoticias(data.noticias || []);
      setFuentes(data.fuentes || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNoticias();
    // Actualizar cada 5 minutos
    const interval = setInterval(fetchNoticias, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Filtrar noticias
  const noticiasFiltradas = noticias.filter((noticia) => {
    const coincideBusqueda = busqueda === '' || 
      noticia.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      noticia.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    
    const coincideFuente = fuenteSeleccionada === 'todas' || noticia.fuente === fuenteSeleccionada;
    
    return coincideBusqueda && coincideFuente;
  });

  return (
    <div className="min-h-screen bg-[#0f0f0f] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <Newspaper className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-white">Noticias</h1>
          </div>
          <p className="mt-2 text-gray-400">
            Ultimas noticias sobre los incendios forestales en Chile
          </p>
        </div>

        {/* Controles */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            {/* Busqueda */}
            <div className="relative flex-1 sm:max-w-md">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar noticias..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
            </div>

            {/* Filtro por fuente */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              <select
                value={fuenteSeleccionada}
                onChange={(e) => setFuenteSeleccionada(e.target.value)}
                className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] py-2.5 pl-10 pr-10 text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <option value="todas">Todas las fuentes</option>
                {fuentes.map((fuente) => (
                  <option key={fuente} value={fuente}>
                    {fuente}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Boton actualizar */}
          <button
            onClick={fetchNoticias}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-[#2a2a2a] px-4 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:bg-[#3a3a3a] hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
        </div>

        {/* Estado */}
        <div className="mb-6 flex items-center justify-between text-sm text-gray-400">
          <span>
            {noticiasFiltradas.length} noticia{noticiasFiltradas.length !== 1 ? 's' : ''} encontrada{noticiasFiltradas.length !== 1 ? 's' : ''}
          </span>
          {!loading && noticias.length > 0 && (
            <span>Ultima actualizacion: {new Date().toLocaleTimeString('es-CL')}</span>
          )}
        </div>

        {/* Contenido */}
        {error ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] py-16">
            <AlertCircle className="mb-4 h-12 w-12 text-red-500" />
            <p className="mb-4 text-gray-400">{error}</p>
            <button
              onClick={fetchNoticias}
              className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
            >
              Reintentar
            </button>
          </div>
        ) : loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl border border-[#2a2a2a] bg-[#1a1a1a]"
              >
                <div className="h-48 bg-[#222]"></div>
                <div className="p-5">
                  <div className="mb-3 h-6 w-24 rounded bg-[#222]"></div>
                  <div className="mb-2 h-6 rounded bg-[#222]"></div>
                  <div className="mb-4 h-16 rounded bg-[#222]"></div>
                  <div className="h-4 w-32 rounded bg-[#222]"></div>
                </div>
              </div>
            ))}
          </div>
        ) : noticiasFiltradas.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] py-16">
            <Newspaper className="mb-4 h-12 w-12 text-gray-500" />
            <p className="mb-2 text-lg font-medium text-white">No se encontraron noticias</p>
            <p className="text-sm text-gray-400">
              {noticias.length === 0
                ? 'Configura tus API keys en .env.local para ver noticias en vivo'
                : 'Intenta con otros terminos de busqueda'}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {noticiasFiltradas.map((noticia) => (
              <NoticiaCard key={noticia.id} noticia={noticia} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
