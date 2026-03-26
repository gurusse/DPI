export async function fetchWebsiteContent(url: string): Promise<string> {
  const proxies = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
    `https://corsproxy.io/?url=${encodeURIComponent(url)}`,
  ];

  for (const proxyUrl of proxies) {
    try {
      const response = await fetch(proxyUrl, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) continue;
      const html = await response.text();
      return extractTextFromHTML(html, url);
    } catch {
      continue;
    }
  }
  return `URL: ${url}\n[No se pudo obtener el contenido de la página. Analizá basándote en la URL y lo que conocés de este sitio.]`;
}

function extractTextFromHTML(html: string, url: string): string {
  // Extract title
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';

  // Extract meta description
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const description = descMatch ? descMatch[1].trim() : '';

  // Extract meta keywords
  const kwMatch = html.match(/<meta[^>]+name=["']keywords["'][^>]+content=["']([^"']+)["']/i);
  const keywords = kwMatch ? kwMatch[1].trim() : '';

  // Extract h1/h2/h3
  const headings: string[] = [];
  const hMatches = html.matchAll(/<h[123][^>]*>(.*?)<\/h[123]>/gi);
  for (const m of hMatches) {
    const text = m[1].replace(/<[^>]+>/g, '').trim();
    if (text) headings.push(text);
    if (headings.length >= 15) break;
  }

  // Extract visible text (strip scripts, styles, etc)
  let bodyText = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#\d+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .substring(0, 6000);

  // Check for HTTPS
  const hasHttps = url.startsWith('https://');

  // Check for schema markup
  const hasSchema = html.includes('application/ld+json') || html.includes('schema.org');

  // Check for Open Graph
  const hasOG = html.includes('og:title') || html.includes('og:description');

  // Check for viewport meta
  const hasMobile = html.includes('viewport') && html.includes('width=device-width');

  // Check for contact info
  const hasContact = /contact|contacto|contactar|whatsapp|teléfono|telefono|email|correo/i.test(html);

  // Check for social links
  const hasSocial = /linkedin|instagram|twitter|facebook|youtube/i.test(html);

  // Check for Google Analytics / GTM
  const hasAnalytics = /gtag|googletagmanager|analytics/i.test(html);

  return `=== ANÁLISIS TÉCNICO DEL SITIO ===
URL: ${url}
HTTPS activo: ${hasHttps ? 'Sí' : 'No'}
Schema markup: ${hasSchema ? 'Detectado' : 'No detectado'}
Open Graph: ${hasOG ? 'Presente' : 'Ausente'}
Adaptación mobile (viewport): ${hasMobile ? 'Sí' : 'No detectado'}
Datos de contacto presentes: ${hasContact ? 'Sí' : 'No claro'}
Links a redes sociales: ${hasSocial ? 'Sí' : 'No detectados'}
Analytics/GTM: ${hasAnalytics ? 'Presente' : 'No detectado'}

=== METADATOS ===
Título: ${title || '(sin título)'}
Meta description: ${description || '(sin descripción)'}
Keywords: ${keywords || '(sin keywords)'}

=== HEADINGS (H1/H2/H3) ===
${headings.length > 0 ? headings.map((h, i) => `${i + 1}. ${h}`).join('\n') : '(no se detectaron headings)'}

=== CONTENIDO VISIBLE (primeros 6000 caracteres) ===
${bodyText}`;
}
