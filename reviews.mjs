export const productKey = /^(?:[0-7]-(?:homme|femme)|(?:8|9|10)-accessoires)$/;

const schema = `CREATE TABLE IF NOT EXISTS product_reviews (
  id INTEGER PRIMARY KEY,
  product TEXT NOT NULL,
  code_hash TEXT NOT NULL UNIQUE,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  published_at TEXT,
  hidden INTEGER NOT NULL DEFAULT 0
)`;

const reviewIndex = `CREATE INDEX IF NOT EXISTS product_reviews_published
  ON product_reviews (product, published_at DESC, id DESC)
  WHERE published_at IS NOT NULL AND hidden = 0`;

let schemaReady;
function prepareDatabase(db) {
  schemaReady ??= db.batch([db.prepare(schema), db.prepare(reviewIndex)]).catch(error => {
    schemaReady = undefined;
    throw error;
  });
  return schemaReady;
}

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
  });
}

async function readJson(request) {
  const maxBytes = 8192;
  if (!request.body || Number(request.headers.get('Content-Length')) > maxBytes) return null;
  const reader = request.body.getReader();
  const buffer = new Uint8Array(maxBytes);
  let length = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      if (length + value.length > maxBytes) {
        await reader.cancel();
        return null;
      }
      buffer.set(value, length);
      length += value.length;
    }
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer.subarray(0, length)));
  } catch {
    return null;
  }
}

export async function reviewResponse(request, db, url) {
  const path = url.pathname.slice('/api/avis/'.length);
  const verification = path.endsWith('/verification');
  const product = verification ? path.slice(0, -'/verification'.length) : path;
  if (!productKey.test(product)) return json({ message: 'Article introuvable.' }, 404);

  try {
    if (request.method === 'GET' && !verification) {
      await prepareDatabase(db);
      const published = `FROM product_reviews WHERE product = ? AND published_at IS NOT NULL AND hidden = 0`;
      const [totals, recent] = await db.batch([
        db.prepare(`SELECT COUNT(*) AS count, AVG(rating) AS average ${published}`).bind(product),
        db.prepare(`SELECT rating, comment, published_at AS date ${published}
          ORDER BY published_at DESC, id DESC LIMIT 20`).bind(product)
      ]);
      return json({ ...totals.results[0], reviews: recent.results });
    }

    if (request.method !== 'POST') return json({ message: 'Méthode non autorisée.' }, 405);
    if (request.headers.get('Origin') !== url.origin) return json({ message: 'Requête refusée.' }, 403);
    if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
      return json({ message: 'Format non pris en charge.' }, 415);
    }

    const body = await readJson(request);
    const code = typeof body?.code === 'string' ? body.code.trim().toLowerCase() : '';
    if (!/^[a-f0-9]{32}$/.test(code)) return json({ message: 'Vérifie ton code d’achat.' }, 400);

    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
    const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    const invalidCode = 'Ce code est invalide pour cet article ou a déjà été utilisé.';
    const validPass = 'product = ? AND code_hash = ? AND published_at IS NULL AND hidden = 0';

    await prepareDatabase(db);
    if (verification) {
      const match = await db.prepare(`SELECT 1 FROM product_reviews WHERE ${validPass}`)
        .bind(product, hash).first();
      return match ? json({ message: 'Achat vérifié.' }) : json({ message: invalidCode }, 403);
    }

    const { rating } = body;
    const comment = typeof body.comment === 'string' ? body.comment.trim() : '';
    if (!comment || comment.length > 1000 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      return json({ message: 'Vérifie la note et le commentaire.' }, 400);
    }

    const result = await db.prepare(`UPDATE product_reviews
      SET rating = ?, comment = ?, published_at = ?
      WHERE ${validPass}`)
      .bind(rating, comment, new Date().toISOString(), product, hash).run();

    if (result.meta.changes !== 1) {
      return json({ message: invalidCode }, 403);
    }
    return json({ message: 'Merci, ton avis a été publié.' }, 201);
  } catch {
    return json({ message: 'Les avis sont temporairement indisponibles.' }, 503);
  }
}
