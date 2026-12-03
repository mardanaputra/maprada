/**
 * Vercel Serverless Function for dynamic WhatsApp & Social Media Open Graph previews.
 * Serves personalized og:title, og:description, and og:image when links include ?to=Nama+Tamu.
 */

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default function handler(req, res) {
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'maprada-gavin.vercel.app';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const origin = `${proto}://${host}`;

  const rawParam =
    req.query?.to ??
    req.query?.nama ??
    req.query?.untuk ??
    req.query?.u ??
    '';
  const rawGuest = Array.isArray(rawParam) ? rawParam[0] : rawParam;
  const guestName = String(rawGuest).replace(/\s+/g, ' ').trim().slice(0, 80);

  const safeGuest = guestName ? escapeHtml(guestName) : '';
  const imageUrl = `${origin}/images/gavin_gallery_1.jpg`;
  const requestPath = req.url && !req.url.startsWith('/api/og') ? req.url : guestName ? `/?to=${encodeURIComponent(guestName)}` : '/';
  const pageUrl = escapeHtml(`${origin}${requestPath}`);

  const title = safeGuest
    ? `Kepada ${safeGuest} • Undangan Tigang Sasih Gavin`
    : 'Undangan Tigang Sasih - I Putu Gavin Rarendra Devanka';

  const description = safeGuest
    ? `Yth. ${safeGuest}, kami mengundang Anda pada Upacara Manusa Yadnya Tigang Sasih I Putu Gavin Rarendra Devanka. Senin, 14 Desember 2026 • Pukul 09.00 WITA - Selesai • Link. Cenggiling.`
    : 'Mengundang Bapak/Ibu/Saudara/i pada Upacara Manusa Yadnya Tigang Sasih (3 Bulanan) putra kami I Putu Gavin Rarendra Devanka. Senin, 14 Desember 2026 • Pukul 09.00 WITA - Selesai • Link. Cenggiling.';

  const html = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/png" href="${origin}/favicon.png" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="#85664B" />

    <!-- Open Graph / WhatsApp Preview -->
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:site_name" content="mapradainvitation" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:secure_url" content="${imageUrl}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1024" />
    <meta property="og:image:height" content="682" />
    <meta property="og:image:alt" content="Foto Upacara Tigang Sasih I Putu Gavin Rarendra Devanka" />

    <!-- Twitter / X Preview -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${imageUrl}" />
  </head>
  <body>
    <h1>${title}</h1>
    <p>${description}</p>
  </body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600');
  res.status(200).send(html);
}
