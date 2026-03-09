/**
 * Export utilities for Verbissinventur
 * Supports CSV (semicolon-separated, UTF-8 BOM) and JSON export
 */

export function exportCSV(plots, lang, i18n) {
  const BOM = '\uFEFF';
  const SEP = ';';

  const headerCols = [
    i18n.header.canton,
    i18n.header.transect,
    i18n.header.plot,
    i18n.header.date,
    i18n.header.slope,
    i18n.header.shading,
    i18n.header.team,
    i18n.header.regen_area
  ];

  const treeCols = [
    i18n.tree.species,
    i18n.tree.height_class,
    i18n.tree.distance,
    i18n.tree.tree_length,
    i18n.tree.terminal_shoot,
    i18n.tree.winter_browsing,
    i18n.tree.summer_browsing,
    i18n.tree.other_damage,
    i18n.tree.remarks
  ];

  let csv = BOM;
  csv += [...headerCols, ...treeCols].join(SEP) + '\n';

  for (const plot of plots) {
    const h = plot.header || {};
    const headerValues = [
      h.canton || '',
      h.transect || '',
      h.plot || '',
      h.date || '',
      h.slope ?? '',
      h.shading ?? '',
      h.team || '',
      h.regenArea ?? ''
    ];

    if (!plot.trees || plot.trees.length === 0) {
      csv += headerValues.map(v => escapeCSV(v)).join(SEP) + SEP + '\n';
    } else {
      for (const tree of plot.trees) {
        const treeValues = [
          tree.species || '',
          tree.heightClass || '',
          tree.distance ?? '',
          tree.treeLength ?? '',
          tree.terminalShoot ?? '',
          tree.winterBrowsing || '',
          tree.summerBrowsing || '',
          tree.otherDamage || '',
          tree.remarks || ''
        ];
        csv += [...headerValues, ...treeValues].map(v => escapeCSV(v)).join(SEP) + '\n';
      }
    }
  }

  return csv;
}

function escapeCSV(value) {
  const str = String(value);
  if (str.includes(';') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

export function exportJSON(plots) {
  const data = plots.map(plot => ({
    header: {
      canton: plot.header?.canton || '',
      transect: plot.header?.transect || '',
      plot: plot.header?.plot || '',
      date: plot.header?.date || '',
      slope: plot.header?.slope ?? null,
      shading: plot.header?.shading ?? null,
      team: plot.header?.team || '',
      regen_area: plot.header?.regenArea ?? null
    },
    trees: (plot.trees || []).map(tree => ({
      species: tree.species || '',
      height_class: tree.heightClass || '',
      distance: tree.distance ?? null,
      tree_length: tree.treeLength ?? null,
      terminal_shoot: tree.terminalShoot ?? null,
      winter_browsing: tree.winterBrowsing || '',
      summer_browsing: tree.summerBrowsing || '',
      other_damage: tree.otherDamage || '',
      remarks: tree.remarks || ''
    }))
  }));

  return JSON.stringify({ plots: data }, null, 2);
}

export function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function shareFile(content, filename, mimeType) {
  if (!navigator.share || !navigator.canShare) {
    return false;
  }
  try {
    const file = new File([content], filename, { type: mimeType });
    if (navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Verbissinventur Export' });
      return true;
    }
  } catch (e) {
    console.warn('Share failed:', e);
  }
  return false;
}
