import { NextResponse } from 'next/server';
import Parser from 'rss-parser';
import type { Noticia } from '@/lib/types';

const parser = new Parser({
  customFields: {
    item: ['media:content', 'enclosure'],
  },
});

// Cache de RSS (10 minutos)
let cache: { data: Noticia[]; timestamp: number } | null = null;
const CACHE_DURATION = 10 * 60 * 1000;

interface RSSItem {
  title?: string;
  contentSnippet?: string;
  content?: string;
  link?: string;
  pubDate?: string;
  isoDate?: string;
  enclosure?: { url?: string };
  'media:content'?: { $?: { url?: string } };
}

const RSS_FEEDS = [
  {
    url: 'https://www.biobiochile.cl/feed/rss-categoria-region-de-valparaiso.xml',
    fuente: 'BioBioChile',
  },
  {
    url: 'https://www.biobiochile.cl/feed/rss-categoria-nacional.xml',
    fuente: 'BioBioChile Nacional',
  },
  {
    url: 'https://www.emol.com/rss/rss.asp',
    fuente: 'Emol',
  },
];

async function fetchFeed(feedConfig: { url: string; fuente: string }): Promise<Noticia[]> {
  try {
    const feed = await parser.parseURL(feedConfig.url);
    
    return (feed.items || [])
      .filter((item: RSSItem) => {
        // Filtrar solo noticias relacionadas con incendios
        const texto = `${item.title || ''} ${item.contentSnippet || ''}`.toLowerCase();
        return texto.includes('incendio') || 
               texto.includes('fuego') || 
               texto.includes('forestal') ||
               texto.includes('bombero') ||
               texto.includes('evacuaci');
      })
      .map((item: RSSItem, index: number) => {
        // Intentar obtener imagen
        let urlImagen: string | null = null;
        if (item.enclosure?.url) {
          urlImagen = item.enclosure.url;
        } else if (item['media:content']?.$?.url) {
          urlImagen = item['media:content'].$.url;
        }

        return {
          id: `rss-${feedConfig.fuente}-${index}-${Date.now()}`,
          titulo: item.title || '',
          descripcion: item.contentSnippet || item.content || '',
          url: item.link || '',
          urlImagen,
          fuente: feedConfig.fuente,
          fechaPublicacion: item.isoDate || item.pubDate || new Date().toISOString(),
        };
      });
  } catch (error) {
    console.error(`Error fetching RSS ${feedConfig.fuente}:`, error);
    return [];
  }
}

export async function GET() {
  try {
    // Verificar cache
    if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
      return NextResponse.json({ noticias: cache.data });
    }

    // Fetch all feeds in parallel
    const results = await Promise.all(RSS_FEEDS.map(fetchFeed));
    
    // Flatten and sort by date
    const noticias = results
      .flat()
      .filter(n => n.titulo && n.url)
      .sort((a, b) => new Date(b.fechaPublicacion).getTime() - new Date(a.fechaPublicacion).getTime());

    // Update cache
    cache = { data: noticias, timestamp: Date.now() };

    return NextResponse.json({ noticias });
  } catch (error) {
    console.error('Error en API RSS:', error);
    return NextResponse.json({ noticias: [] }, { status: 500 });
  }
}
