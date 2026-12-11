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
  '5-femme': [[.563, .451, .049]],
  '5-homme': [[.556, .506, .046]],
  '6-femme': [[.598, .84, .061]],
    '7-femme': [[.568, .465, .065]],
  '7-homme': [[.571, .434, .066]],
  '8-accessoires': [[.516, .207, .093]],
  '9-accessoires': [[.385, .407, .085], [.619, .405, .089]]
};
// The rider and the sock marks shift slightly between color photographs.
const frontPrintsByColor = {
  '6-homme': {
    'bleu-marine': [[.572, .886, .046]],
    'bordeaux': [[.574, .882, .049]],
    'gris-clair': [[.584, .882, .051]],
    'noir': [[.584, .893, .049]],
    'vert-olive': [[.575, .878, .049]]
  },
  '9-accessoires': {
    'gris-clair': [[.384, .389, .087], [.619, .387, .091]],
    'bordeaux': [[.385, .415, .087], [.620, .414, .092]]
  }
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

// The archived photos have different framing from the mannequin views.
const flatPrints = {
  '0-femme': {
    'noir-dos': [0.472, 0.353, 0.359],
    'noir-face': [0.676, 0.330, 0.090],
  },
  '0-homme': {
    'noir-dos': [0.472, 0.353, 0.359],
    'noir-face': [0.676, 0.330, 0.090],
  },
  '1-femme': {
    'gris-clair-face': [0.658, 0.230, 0.114],
    'noir-dos': [0.452, 0.316, 0.407],
    'noir-face': [0.631, 0.294, 0.088],
  },
  '1-homme': {
    'gris-clair-face': [0.658, 0.230, 0.114],
    'noir-dos': [0.452, 0.316, 0.407],
    'noir-face': [0.631, 0.294, 0.088],
  },
  '10-accessoires': {
    'bleu-marine-face': [0.490, 0.464, 0.056],
    'bordeaux-face': [0.474, 0.460, 0.058],
    'gris-clair-face': [0.498, 0.464, 0.059],
    'noir-face': [0.506, 0.464, 0.056],
    'vert-olive-face': [0.486, 0.461, 0.057],
  },
  '2-femme': {
    'gris-clair-dos': [0.642, 0.381, 0.489],
    'gris-clair-face': [0.766, 0.314, 0.126],
  },
  '2-homme': {
    'bleu-marine-face': [0.612, 0.335, 0.095],
    'gris-clair-face': [0.661, 0.336, 0.101],
    'noir-face': [0.708, 0.334, 0.100],
  },
  '3-femme': {
    'bleu-marine-face': [0.569, 0.424, 0.043],
    'gris-clair-face': [0.569, 0.425, 0.049],
    'noir-face': [0.585, 0.424, 0.045],
    'vert-olive-face': [0.557, 0.424, 0.046],
  },
  '3-homme': {
    'bleu-marine-face': [0.569, 0.424, 0.040],
    'gris-clair-face': [0.570, 0.425, 0.046],
    'noir-face': [0.586, 0.425, 0.042],
    'vert-olive-face': [0.559, 0.424, 0.046],
  },
  '5-femme': {
    'bleu-marine-face': [0.572, 0.374, 0.043],
    'bordeaux-face': [0.573, 0.374, 0.044],
    'gris-clair-face': [0.574, 0.373, 0.043],
    'noir-face': [0.576, 0.370, 0.046],
    'vert-olive-face': [0.569, 0.375, 0.046],
  },
  '5-homme': {
    'bleu-marine-face': [0.588, 0.381, 0.049],
    'bordeaux-face': [0.589, 0.380, 0.055],
    'gris-clair-face': [0.587, 0.381, 0.054],
    'noir-face': [0.597, 0.380, 0.050],
    'vert-olive-face': [0.591, 0.381, 0.054],
  },
  '6-femme': {
    'bleu-marine-face': [0.602, 0.539, 0.055],
    'bordeaux-face': [0.611, 0.540, 0.084],
    'gris-clair-face': [0.601, 0.539, 0.057],
    'noir-face': [0.613, 0.540, 0.055],
    'vert-olive-face': [0.600, 0.539, 0.057],
  },
  '6-homme': {
    'bleu-marine-face': [0.596, 0.560, 0.053],
    'bordeaux-face': [0.590, 0.560, 0.058],
    'gris-clair-face': [0.591, 0.561, 0.057],
    'noir-face': [0.605, 0.561, 0.054],
    'vert-olive-face': [0.595, 0.560, 0.058],
  },
  '7-femme': {
    'bleu-marine-face': [0.560, 0.448, 0.047],
    'bordeaux-face': [0.547, 0.448, 0.050],
    'gris-clair-face': [0.555, 0.449, 0.050],
    'noir-face': [0.571, 0.448, 0.047],
    'vert-olive-face': [0.555, 0.449, 0.048],
  },
  '7-homme': {
    'bleu-marine-face': [0.561, 0.435, 0.042],
    'bordeaux-face': [0.581, 0.441, 0.114],
    'gris-clair-face': [0.561, 0.435, 0.042],
    'noir-face': [0.578, 0.435, 0.042],
    'vert-olive-face': [0.560, 0.437, 0.044],
  },
  '8-accessoires': {
    'bleu-marine-face': [0.504, 0.449, 0.087],
    'bordeaux-face': [0.486, 0.449, 0.091],
    'gris-clair-face': [0.509, 0.449, 0.090],
    'noir-face': [0.515, 0.449, 0.091],
    'vert-olive-face': [0.501, 0.449, 0.090],
  },
  '9-accessoires': {
    'bleu-marine-face': [0.503, 0.438, 0.055],
    'bordeaux-face': [0.504, 0.437, 0.056],
    'gris-clair-face': [0.497, 0.436, 0.057],
    'noir-face': [0.522, 0.436, 0.055],
    'vert-olive-face': [0.508, 0.438, 0.055],
  },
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

function orangeInk(red, green, blue, nearSkin) {
  return red > (nearSkin ? 124 : 82) && red - green > (nearSkin ? 43 : 22) &&
    green - blue > 8 && red - blue > (nearSkin ? 72 : 44) && green < red * .86;
}

function clearPrint(context, cx, cy, width, stature, nearSkin) {
  const x = Math.max(0, Math.round(cx - width * .73));
  const y = Math.max(0, Math.round(cy - Math.max(width * .36, stature * .051)));
  const w = Math.min(context.canvas.width - x, Math.round(width * 1.46));
  const h = Math.min(context.canvas.height - y, Math.round(Math.max(width * .72, stature * .102)));
  const region = context.getImageData(x, y, w, h);
  const bytes = region.data;
  const mask = new Uint8Array(w * h);
  const radius = Math.max(2, Math.round(context.canvas.width / (nearSkin ? 260 : 175)));

  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const index = row * w + col;
      if (!orangeInk(bytes[index * 4], bytes[index * 4 + 1], bytes[index * 4 + 2], nearSkin)) continue;
      for (let dy = Math.max(-radius, -row); dy <= Math.min(radius, h - row - 1); dy++) {
        const extent = Math.floor(Math.sqrt(radius * radius - dy * dy));
        const start = (row + dy) * w;
        mask.fill(1, start + Math.max(0, col - extent), start + Math.min(w, col + extent + 1));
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

export async function renderBranding(canvas, photo, product, view, tier, color) {
  const flatView = view === 'originalFront' ? 'face' : view === 'originalBack' ? 'dos' : null;
  const flatPrint = flatView && flatPrints[product]?.[color + '-' + flatView];
  const modelPrints = view === 'img'
    ? frontPrintsByColor[product]?.[color] ?? frontPrints[product]
    : backPrints[product];
  const prints = flatView ? (flatPrint && [flatPrint]) : modelPrints;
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
    clearPrint(context, x, y, size * width, height, !flatView && /^(?:5-|6-|9-)/.test(product));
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
