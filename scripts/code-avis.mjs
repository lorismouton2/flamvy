import { createHash, randomBytes } from 'node:crypto';
import { productKey } from '../reviews.mjs';

const product = process.argv[2] ?? '';
if (!productKey.test(product)) {
  console.error('Utilisation : node scripts/code-avis.mjs 0-homme');
  process.exit(1);
}

const code = randomBytes(16).toString('hex');
const hash = createHash('sha256').update(code).digest('hex');
console.log(`Code à remettre à l’acheteur : ${code}`);
console.log(`INSERT INTO product_reviews (product, code_hash) VALUES ('${product}', '${hash}');`);
