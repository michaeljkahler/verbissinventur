/**
 * Validation utilities for Verbissinventur
 */

export function validateHeaderField(field, value) {
  switch (field) {
    case 'canton':
      return value && value.length > 0;
    case 'transect':
      return value >= 1 && value <= 10 && Number.isInteger(Number(value));
    case 'plot':
      return /^[AB][1-5]$/.test(value);
    case 'date':
      return isValidDate(value);
    case 'slope':
      return value !== '' && Number(value) >= 0 && Number(value) <= 100 && Number.isInteger(Number(value));
    case 'shading':
      return value !== '' && Number(value) >= 0 && Number(value) <= 100 && Number(value) % 5 === 0;
    case 'team':
      return true; // optional
    case 'regen_area':
      return true; // optional
    default:
      return true;
  }
}

export function isValidDate(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  return !isNaN(d.getTime());
}

export function validateTreeLength(heightClass, treeLength) {
  const len = Number(treeLength);
  if (isNaN(len) || len < 0.5 || len > 130) return { valid: false, warning: true };

  const ranges = {
    'H0': { min: 0.5, max: 9.5 },
    'H1': { min: 10, max: 39.5 },
    'H2': { min: 40, max: 69.5 },
    'H3': { min: 70, max: 99.5 },
    'H4': { min: 100, max: 130 }
  };

  const range = ranges[heightClass];
  if (!range) return { valid: true, warning: false };

  if (len < range.min || len > range.max) {
    return { valid: true, warning: true }; // Warning, not hard block
  }
  return { valid: true, warning: false };
}

export function validateDistance(distance) {
  const d = Number(distance);
  return !isNaN(d) && d >= 0 && d <= 5.0;
}

export function validateTerminalShoot(shootLength, treeLength) {
  const s = Number(shootLength);
  const t = Number(treeLength);
  if (isNaN(s)) return { valid: false, warning: false };
  if (s < 0) return { valid: false, warning: false };
  if (s === 0) return { valid: true, warning: false }; // 0 is allowed
  if (s > 0 && s < 0.5) return { valid: true, warning: true }; // should round to 0.5
  if (!isNaN(t) && s > t) return { valid: true, warning: true }; // shoot > tree length
  return { valid: true, warning: false };
}

export function countTreesForSpeciesHeight(trees, speciesCode, heightClass) {
  return trees.filter(t => t.species === speciesCode && t.heightClass === heightClass).length;
}

export function getRequiredHeaderFields() {
  return ['canton', 'transect', 'plot', 'date', 'slope', 'shading'];
}
