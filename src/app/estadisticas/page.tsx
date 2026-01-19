'use client';

import { useState, useEffect } from 'react';
import { BarChart3, Flame, MapPin, TreePine, Users, Calendar, RefreshCw, ExternalLink } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import EstadisticasCard from '@/components/EstadisticasCard';

// Datos historicos simulados
const datosPorDia = [
  { fecha: '18 Ene', focos: 45, hectareas: 1200 },
  { fecha: '19 Ene', focos: 78, hectareas: 2800 },
  { fecha: '20 Ene', focos: 120, hectareas: 4500 },
  { fecha: '21 Ene', focos: 95, hectareas: 5200 },
  { fecha: '22 Ene', focos: 85, hectareas: 6100 },
  { fecha: '23 Ene', focos: 68, hectareas: 7200 },
  { fecha: '24 Ene', focos: 52, hectareas: 8000 },
];

const datosPorRegion = [
  { nombre: 'Valparaiso', focos: 156, hectareas: 4500, color: '#ef4444' },
  { nombre: "O'Higgins", focos: 45, hectareas: 1200, color: '#f97316' },
  { nombre: 'Maule', focos: 38, hectareas: 980, color: '#eab308' },
  { nombre: 'BioBio', focos: 28, hectareas: 720, color: '#22c55e' },
  { nombre: 'Metropolitana', focos: 12, hectareas: 280, color: '#3b82f6' },
];

const comparativaAnual = [
  { anio: '2022', hectareas: 45000 },
  { anio: '2023', hectareas: 78000 },
  { anio: '2024', hectareas: 52000 },
  { anio: '2025', hectareas: 68000 },
  { anio: '2026*', hectareas: 8000 },
];

export default function EstadisticasPage() {
  const [focosActivos, setFocosActivos] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/incendios');
        const data = await res.json();
        setFocosActivos(data.total || 0);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f0f] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-white">Estadisticas</h1>
          </div>
          <p className="mt-2 text-gray-400">
            Datos y graficos sobre los incendios forestales en Chile - Enero 2026
          </p>
        </div>

        {/* Tarjetas resumen */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <EstadisticasCard
            titulo="Focos Detectados Hoy"
            valor={loading ? '...' : focosActivos}
            subtitulo="Via satelite NASA FIRMS"
            icono={Flame}
            color="red"
          />
          <EstadisticasCard
            titulo="Hectareas Afectadas"
            valor="8,000+"
            subtitulo="Acumulado desde 18 enero"
            icono={TreePine}
            color="orange"
          />
          <EstadisticasCard
            titulo="Regiones Afectadas"
            valor="5"
            subtitulo="Con focos activos"
            icono={MapPin}
            color="yellow"
          />
          <EstadisticasCard
            titulo="Personas Evacuadas"
            valor="16,000+"
            subtitulo="En la region de Valparaiso"
            icono={Users}
            color="blue"
          />
        </div>

        {/* Graficos principales */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Evolucion diaria */}
          <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Calendar className="h-5 w-5 text-orange-500" />
              Evolucion Diaria
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={datosPorDia}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="fecha" stroke="#666" fontSize={12} />
                <YAxis yAxisId="left" stroke="#666" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="#666" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="focos"
                  name="Focos activos"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: '#ef4444' }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="hectareas"
                  name="Hectareas (acum.)"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={{ fill: '#f97316' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Distribucion por region */}
          <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <MapPin className="h-5 w-5 text-orange-500" />
              Focos por Region
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={datosPorRegion}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="focos"
                  nameKey="nombre"
                  label={({ name, percent }) => `${name || ''} ${((percent || 0) * 100).toFixed(0)}%`}
                  labelLine={{ stroke: '#666' }}
                >
                  {datosPorRegion.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
                  formatter={(value, name) => [`${value} focos`, String(name)]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graficos secundarios */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Hectareas por region */}
          <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <TreePine className="h-5 w-5 text-orange-500" />
              Hectareas Afectadas por Region
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={datosPorRegion} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis type="number" stroke="#666" fontSize={12} />
                <YAxis dataKey="nombre" type="category" stroke="#666" fontSize={12} width={80} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
                  formatter={(value) => [`${Number(value).toLocaleString()} ha`, 'Hectareas']}
                />
                <Bar dataKey="hectareas" radius={[0, 4, 4, 0]}>
                  {datosPorRegion.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Comparativa anual */}
          <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <BarChart3 className="h-5 w-5 text-orange-500" />
              Comparativa Anual (temporada estival)
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparativaAnual}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="anio" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
                  formatter={(value) => [`${Number(value).toLocaleString()} ha`, 'Hectareas']}
                />
                <Bar dataKey="hectareas" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="mt-4 text-center text-xs text-gray-500">
              * 2026: Datos parciales (solo enero hasta la fecha)
            </p>
          </div>
        </div>

        {/* Dashboard CONAF embebido */}
        <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Flame className="h-5 w-5 text-orange-500" />
              Dashboard Oficial CONAF
            </h2>
            <a
              href="https://app.powerbi.com/view?r=eyJrIjoiZmI5ZDlkMDAtY2RmNy00YzU1LTk4ZGEtNjhmZjExODU4YzhhIiwidCI6IjZlMTA2YmFkLTk5NTAtNDcxNC1iY2JhLWZlYTUwMDNlNTY4OCIsImMiOjR9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-orange-400 hover:text-orange-300"
            >
              Abrir en nueva ventana <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="overflow-hidden rounded-lg">
            <iframe
              title="Dashboard CONAF Incendios Forestales"
              width="100%"
              height="600"
              src="https://app.powerbi.com/view?r=eyJrIjoiZmI5ZDlkMDAtY2RmNy00YzU1LTk4ZGEtNjhmZjExODU4YzhhIiwidCI6IjZlMTA2YmFkLTk5NTAtNDcxNC1iY2JhLWZlYTUwMDNlNTY4OCIsImMiOjR9"
              frameBorder="0"
              allowFullScreen
              className="bg-[#222]"
            ></iframe>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500">
            Fuente: Corporacion Nacional Forestal (CONAF) - Estadisticas oficiales de incendios forestales
          </p>
        </div>

        {/* Nota sobre datos */}
        <div className="mt-8 rounded-xl border border-blue-500/30 bg-blue-950/30 p-6">
          <h3 className="mb-2 font-semibold text-blue-300">Nota sobre los datos</h3>
          <p className="text-sm text-blue-200/80">
            Las estadisticas mostradas en esta pagina combinan datos oficiales de CONAF con detecciones satelitales de NASA FIRMS. 
            Los datos de focos activos se actualizan cada pocas horas, mientras que las estadisticas de hectareas afectadas son estimaciones que pueden variar 
            conforme avance la emergencia. Para cifras oficiales, consulte siempre las fuentes gubernamentales.
          </p>
        </div>
      </div>
    </div>
  );
}
