import { NextResponse } from 'next/server';
import type { Noticia, NoticiasResponse } from '@/lib/types';

// Cache de noticias (5 minutos)
let cache: { data: NoticiasResponse; timestamp: number } | null = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

async function fetchGNews(): Promise<Noticia[]> {
  const apiKey = process.env.GNEWS_API_KEY;
  if (!apiKey) {
    console.warn('GNEWS_API_KEY no configurada');
    return [];
  }

  try {
    // Query mas amplia para obtener resultados
    const query = encodeURIComponent('incendio forestal Chile');
    const url = `https://gnews.io/api/v4/search?q=${query}&lang=es&max=10&apikey=${apiKey}`;
    
    console.log('Fetching GNews...');
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      console.error('Error GNews:', res.status, await res.text());
      return [];
    }

    const data = await res.json();
    console.log('GNews articles:', data.articles?.length || 0);
    
    return (data.articles || []).map((article: Record<string, unknown>, index: number) => ({
      id: `gnews-${index}-${Date.now()}`,
      titulo: article.title as string,
      descripcion: article.description as string || '',
      url: article.url as string,
      urlImagen: article.image as string | null,
      fuente: (article.source as Record<string, string>)?.name || 'GNews',
      fechaPublicacion: article.publishedAt as string,
    }));
  } catch (error) {
    console.error('Error fetching GNews:', error);
    return [];
  }
}

async function fetchNewsAPI(): Promise<Noticia[]> {
  const apiKey = process.env.NEWSAPI_KEY;
  if (!apiKey) {
    console.warn('NEWSAPI_KEY no configurada');
    return [];
  }

  try {
    const query = encodeURIComponent('incendio Chile');
    // Usar fecha de hace 7 dias para asegurar resultados
    const fromDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const url = `https://newsapi.org/v2/everything?q=${query}&from=${fromDate}&language=es&sortBy=publishedAt&pageSize=20&apiKey=${apiKey}`;
    
    console.log('Fetching NewsAPI...', url);
    const res = await fetch(url, { cache: 'no-store' });
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error('Error NewsAPI:', res.status, errorText);
      return [];
    }

    const data = await res.json();
    console.log('NewsAPI articles:', data.articles?.length || 0, 'status:', data.status);
    
    if (data.status !== 'ok') {
      console.error('NewsAPI returned error:', data.message);
      return [];
    }
    
    return (data.articles || []).map((article: Record<string, unknown>, index: number) => ({
      id: `newsapi-${index}-${Date.now()}`,
      titulo: article.title as string,
      descripcion: article.description as string || '',
      url: article.url as string,
      urlImagen: article.urlToImage as string | null,
      fuente: (article.source as Record<string, string>)?.name || 'NewsAPI',
      fechaPublicacion: article.publishedAt as string,
    }));
  } catch (error) {
    console.error('Error fetching NewsAPI:', error);
    return [];
  }
}

export async function GET() {
  try {
    // Clear cache para testing
    cache = null;
    
    // Verificar cache
    if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
      console.log('Returning cached data');
      return NextResponse.json(cache.data);
    }

    console.log('Fetching fresh news data...');
    
    // Obtener noticias de las APIs (sin RSS por ahora ya que tiene errores)
    const [gnewsNoticias, newsapiNoticias] = await Promise.all([
      fetchGNews(),
      fetchNewsAPI(),
    ]);

    console.log('GNews returned:', gnewsNoticias.length);
    console.log('NewsAPI returned:', newsapiNoticias.length);

    // Combinar y ordenar por fecha
    const todasNoticias = [...gnewsNoticias, ...newsapiNoticias]
      .filter(n => n.titulo && n.url)
      .sort((a, b) => new Date(b.fechaPublicacion).getTime() - new Date(a.fechaPublicacion).getTime());

    console.log('Total noticias after filter:', todasNoticias.length);

    // Eliminar duplicados por titulo similar
    const noticiasUnicas = todasNoticias.reduce((acc: Noticia[], noticia) => {
      const tituloNormalizado = noticia.titulo.toLowerCase().slice(0, 50);
      const existe = acc.some(n => n.titulo.toLowerCase().slice(0, 50) === tituloNormalizado);
      if (!existe) acc.push(noticia);
      return acc;
    }, []);

    // Obtener fuentes unicas
    const fuentes = [...new Set(noticiasUnicas.map(n => n.fuente))];

    const response: NoticiasResponse = {
      noticias: noticiasUnicas.slice(0, 50),
      total: noticiasUnicas.length,
      fuentes,
    };

    // Actualizar cache
    cache = { data: response, timestamp: Date.now() };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error en API noticias:', error);
    return NextResponse.json(
      { error: 'Error al obtener noticias', noticias: [], total: 0, fuentes: [] },
      { status: 500 }
    );
  }
}
