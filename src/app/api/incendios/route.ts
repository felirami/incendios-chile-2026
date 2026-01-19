import { NextResponse } from 'next/server';
import type { FocoIncendio, IncendiosResponse } from '@/lib/types';

// Cache de datos de incendios (10 minutos)
let cache: { data: IncendiosResponse; timestamp: number } | null = null;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutos

// Bounding box para Chile central (Valparaiso, O'Higgins, Maule, BioBio)
const CHILE_CENTRAL_BBOX = {
  west: -73,
  south: -38,
  east: -70,
  north: -32,
};

async function fetchNASAFIRMS(): Promise<FocoIncendio[]> {
  const apiKey = process.env.NASA_FIRMS_KEY;
  
  if (!apiKey) {
    console.warn('NASA_FIRMS_KEY no configurada - usando datos de ejemplo');
    return getMockData();
  }

  try {
    // Obtener datos de los ultimos 7 dias de VIIRS
    const { west, south, east, north } = CHILE_CENTRAL_BBOX;
    const url = `https://firms.modaps.eosdis.nasa.gov/api/area/csv/${apiKey}/VIIRS_SNPP_NRT/${west},${south},${east},${north}/7`;
    
    const res = await fetch(url, { 
      next: { revalidate: 600 },
      headers: {
        'Accept': 'text/csv',
      }
    });
    
    if (!res.ok) {
      console.error('Error NASA FIRMS:', res.status);
      return getMockData();
    }

    const csvText = await res.text();
    const lines = csvText.trim().split('\n');
    
    if (lines.length < 2) {
      return getMockData();
    }

    // Parsear CSV
    const headers = lines[0].split(',');
    const focos: FocoIncendio[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      if (values.length < headers.length) continue;

      const foco: Record<string, string | number> = {};
      headers.forEach((header, index) => {
        foco[header.trim()] = values[index]?.trim() || '';
      });

      focos.push({
        latitude: parseFloat(foco.latitude as string) || 0,
        longitude: parseFloat(foco.longitude as string) || 0,
        brightness: parseFloat(foco.bright_ti4 as string) || 0,
        scan: parseFloat(foco.scan as string) || 0,
        track: parseFloat(foco.track as string) || 0,
        acq_date: foco.acq_date as string || '',
        acq_time: foco.acq_time as string || '',
        satellite: foco.satellite as string || 'VIIRS',
        confidence: foco.confidence as string || 'nominal',
        version: foco.version as string || '',
        bright_t31: parseFloat(foco.bright_ti5 as string) || 0,
        frp: parseFloat(foco.frp as string) || 0,
        daynight: foco.daynight as string || 'D',
      });
    }

    // Filtrar datos validos y recientes
    return focos.filter(f => f.latitude !== 0 && f.longitude !== 0);
  } catch (error) {
    console.error('Error fetching NASA FIRMS:', error);
    return getMockData();
  }
}

// Datos de ejemplo para desarrollo sin API key
function getMockData(): FocoIncendio[] {
  const baseDate = '2026-01-18';
  
  // Simular focos de incendio en la region de Valparaiso
  return [
    // Vina del Mar / Valparaiso
    {
      latitude: -33.0245,
      longitude: -71.5518,
      brightness: 345.2,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1430',
      satellite: 'VIIRS',
      confidence: 'high',
      version: '2.0',
      bright_t31: 290.1,
      frp: 85.3,
      daynight: 'D',
    },
    {
      latitude: -33.0156,
      longitude: -71.5234,
      brightness: 356.8,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1430',
      satellite: 'VIIRS',
      confidence: 'high',
      version: '2.0',
      bright_t31: 295.2,
      frp: 120.5,
      daynight: 'D',
    },
    // Quilpue
    {
      latitude: -33.0467,
      longitude: -71.4426,
      brightness: 332.1,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1830',
      satellite: 'VIIRS',
      confidence: 'nominal',
      version: '2.0',
      bright_t31: 285.3,
      frp: 45.2,
      daynight: 'D',
    },
    // Villa Alemana
    {
      latitude: -33.0423,
      longitude: -71.3734,
      brightness: 328.5,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1830',
      satellite: 'VIIRS',
      confidence: 'nominal',
      version: '2.0',
      bright_t31: 282.1,
      frp: 38.7,
      daynight: 'D',
    },
    // Limache
    {
      latitude: -33.0156,
      longitude: -71.2678,
      brightness: 340.3,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '2030',
      satellite: 'VIIRS',
      confidence: 'high',
      version: '2.0',
      bright_t31: 288.9,
      frp: 67.4,
      daynight: 'N',
    },
    // Cerro La Campana
    {
      latitude: -32.9567,
      longitude: -71.1234,
      brightness: 315.2,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1430',
      satellite: 'VIIRS',
      confidence: 'low',
      version: '2.0',
      bright_t31: 275.4,
      frp: 22.1,
      daynight: 'D',
    },
    // Casablanca
    {
      latitude: -33.3223,
      longitude: -71.4067,
      brightness: 348.7,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1630',
      satellite: 'VIIRS',
      confidence: 'high',
      version: '2.0',
      bright_t31: 292.3,
      frp: 95.8,
      daynight: 'D',
    },
    // Region de O'Higgins
    {
      latitude: -34.1678,
      longitude: -70.7412,
      brightness: 322.4,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1530',
      satellite: 'VIIRS',
      confidence: 'nominal',
      version: '2.0',
      bright_t31: 280.5,
      frp: 35.2,
      daynight: 'D',
    },
    // Region del Maule
    {
      latitude: -35.4256,
      longitude: -71.6534,
      brightness: 338.9,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1430',
      satellite: 'VIIRS',
      confidence: 'high',
      version: '2.0',
      bright_t31: 287.6,
      frp: 72.3,
      daynight: 'D',
    },
    // Region del BioBio
    {
      latitude: -36.8267,
      longitude: -73.0512,
      brightness: 325.6,
      scan: 0.4,
      track: 0.5,
      acq_date: baseDate,
      acq_time: '1730',
      satellite: 'VIIRS',
      confidence: 'nominal',
      version: '2.0',
      bright_t31: 278.9,
      frp: 42.1,
      daynight: 'D',
    },
  ];
}

export async function GET() {
  try {
    // Verificar cache
    if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
      return NextResponse.json(cache.data);
    }

    const focos = await fetchNASAFIRMS();

    const response: IncendiosResponse = {
      focos,
      total: focos.length,
      ultimaActualizacion: new Date().toISOString(),
    };

    // Actualizar cache
    cache = { data: response, timestamp: Date.now() };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error en API incendios:', error);
    return NextResponse.json(
      { error: 'Error al obtener datos de incendios', focos: [], total: 0, ultimaActualizacion: null },
      { status: 500 }
    );
  }
}
