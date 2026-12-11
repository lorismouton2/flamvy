const artwork = [
  '/media/flamvy-core.webp',
  '/media/flamvy-flamme.webp'
];

// Normalized center and print width for each marked area in the catalog photograph.
const frontPrints = {
  '0-femme': [[.59, .31, .070]],
  '0-homme': [[.585, .325, .067]],
  '1-femme': [[.56, .42, .058]],
  '1-homme': [[.575, .30, .057]],
  '2-femme': [[.57, .445, .065]],
  '2-homme': [[.60, .35, .065]],
  '3-femme': [[.578, .312, .062]],
  '3-homme': [[.58, .408, .064]],
  '4-femme': [[.613, .30, .072]],
  '4-homme': [[.567, .418, .063]],
  '5-femme': [[.567, .455, .050]],
  '5-homme': [[.556, .506, .046]],
  '6-femme': [[.598, .84, .061]],
  '6-homme': [[.590, .896, .062]],
  '7-femme': [[.568, .465, .065]],
  '7-homme': [[.571, .434, .066]],
  '8-accessoires': [[.516, .207, .093]],
  '9-accessoires': [[.38, .407, .102], [.62, .407, .10]]
};
const backPrints = {
  '0-femme': [[.50, .342, .253]],
  '0-homme': [[.50, .315, .234]],
  '1-femme': [[.50, .435, .210]],
  '1-homme': [[.50, .319, .235]],
  '2-femme': [[.49, .532, .213]],
  '2-homme': [[.50, .407, .248]],
  '10-accessoires': [[.494, .499, .081]]
};

const logoCache = new Map();
function loadLogo(url) {
  if (!logoCache.has(url)) {
    const logo = new Image();
    logo.src = url;
    logoCache.set(url, logo.decode().then(() => logo).catch(error => {
      logoCache.delete(url);
      throw error;
    }));
  }
  return logoCache.get(url);
}

function orangeInk(red, green, blue) {
  return red > 92 && red - green > 24 && green - blue > 12 &&
    red - blue > 51 && green < red * .85;
}

function clearPrint(context, cx, cy, width, stature) {
  const x = Math.max(0, Math.round(cx - width * .67));
  const y = Math.max(0, Math.round(cy - Math.max(width * .29, stature * .042)));
  const w = Math.min(context.canvas.width - x, Math.round(width * 1.34));
  const h = Math.min(context.canvas.height - y, Math.round(Math.max(width * .58, stature * .084)));
  const region = context.getImageData(x, y, w, h);
  const bytes = region.data;
  const mask = new Uint8Array(w * h);
  const radius = Math.max(2, Math.round(context.canvas.width / 240));

  for (let row = radius; row < h - radius; row++) {
    for (let col = radius; col < w - radius; col++) {
      const index = row * w + col;
      if (!orangeInk(bytes[index * 4], bytes[index * 4 + 1], bytes[index * 4 + 2])) continue;
      for (let dy = -radius; dy <= radius; dy++) {
        const extent = Math.floor(Math.sqrt(radius * radius - dy * dy));
        const start = index + dy * w - extent;
        mask.fill(1, start, start + extent * 2 + 1);
      }
    }
  }

  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const index = row * w + col;
      if (!mask[index]) continue;
      let top = row - 1, bottom = row + 1, left = col - 1, right = col + 1;
      while (top >= 0 && mask[top * w + col]) top--;
      while (bottom < h && mask[bottom * w + col]) bottom++;
      while (left >= 0 && mask[row * w + left]) left--;
      while (right < w && mask[row * w + right]) right++;
      const samples = [
        [top >= 0, top * w + col, row - top],
        [bottom < h, bottom * w + col, bottom - row],
        [left >= 0, row * w + left, col - left],
        [right < w, row * w + right, right - col]
      ].filter(([valid]) => valid);
      const total = samples.reduce((sum, [, , distance]) => sum + 1 / distance, 0);
      if (!total) continue;
      for (let channel = 0; channel < 3; channel++) {
        bytes[index * 4 + channel] = samples.reduce((sum, [, sample, distance]) =>
          sum + bytes[sample * 4 + channel] / distance, 0) / total;
      }
    }
  }
  context.putImageData(region, x, y);
}

export async function renderBranding(canvas, photo, product, view, tier) {
  const prints = (view === 'img' ? frontPrints : view === 'back' ? backPrints : {})[product];
  if (!prints) return false;
  const logo = await loadLogo(artwork[tier]);
  const width = photo.naturalWidth;
  const height = photo.naturalHeight;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.imageSmoothingQuality = 'high';
  context.drawImage(photo, 0, 0);
  for (const [px, py, size] of prints) {
    const x = px * width;
    const y = py * height;
    clearPrint(context, x, y, size * width, height);
    const narrowPanel = /^(?:5-|6-|9-)/.test(product);
    const scale = tier === 0 ? 1 : size > .15 ? 1.16 : narrowPanel ? 1.02 : 1.32;
    const inset = /^(?:5-|6-)/.test(product) ? width * .006 : 0;
    const printWidth = size * width * scale;
    const printHeight = printWidth * logo.naturalHeight / logo.naturalWidth;
    context.globalAlpha = .94;
    context.drawImage(logo, x - inset - printWidth / 2, y - printHeight / 2, printWidth, printHeight);
    context.globalAlpha = 1;
  }
  return true;
}
