/**
 * Verbissinventur PWA — Main Application
 * Vanilla JS, no build step, no frameworks
 * All data embedded inline for file:// compatibility
 */

// ============================================================
// EMBEDDED DATA
// ============================================================
const DATA_SPECIES = [
  {"code":"Ta","group":"nadelbaum","de_name":"Weisstanne","fr_name":"sapin pectiné","lat_name":"Abies alba","has_h0":true},
  {"code":"Fi","group":"nadelbaum","de_name":"Fichte (Rottanne)","fr_name":"épicéa","lat_name":"Picea abies","has_h0":false},
  {"code":"Fö","group":"nadelbaum","de_name":"Föhren","fr_name":"pin, pin sylvestre, pin mugo (rectiligne)","lat_name":"Pinus sylvestris, P. mugo arborea","has_h0":false},
  {"code":"Arv","group":"nadelbaum","de_name":"Arve, Zirbe","fr_name":"arole","lat_name":"Pinus cembra","has_h0":false},
  {"code":"Eib","group":"nadelbaum","de_name":"Eibe","fr_name":"if","lat_name":"Taxus baccata","has_h0":false},
  {"code":"Dgl","group":"nadelbaum","de_name":"Douglasie","fr_name":"douglas","lat_name":"Pseudotsuga menziesii","has_h0":false},
  {"code":"üNb","group":"nadelbaum","de_name":"Übrige Nadelbäume","fr_name":"autres résineux","lat_name":"—","has_h0":false},
  {"code":"Lä","group":"laubbaum","de_name":"Lärchen","fr_name":"mélèzes","lat_name":"Larix decidua, L. kaempferi","has_h0":false},
  {"code":"Ah","group":"laubbaum","de_name":"Ahorne","fr_name":"érable","lat_name":"Acer spp.","has_h0":false},
  {"code":"Ei","group":"laubbaum","de_name":"Eichen","fr_name":"chênes","lat_name":"Quercus spp.","has_h0":false},
  {"code":"Bu","group":"laubbaum","de_name":"Rotbuche","fr_name":"hêtre","lat_name":"Fagus sylvatica","has_h0":false},
  {"code":"Bi","group":"laubbaum","de_name":"Birken","fr_name":"bouleaux","lat_name":"Betula spp.","has_h0":false},
  {"code":"Li","group":"laubbaum","de_name":"Linden","fr_name":"tilleuls","lat_name":"Tilia spp.","has_h0":false},
  {"code":"Pa","group":"laubbaum","de_name":"Pappeln","fr_name":"peupliers","lat_name":"Populus spp.","has_h0":false},
  {"code":"Es","group":"laubbaum","de_name":"Eschen","fr_name":"frênes","lat_name":"Fraxinus spp.","has_h0":false},
  {"code":"Eka","group":"laubbaum","de_name":"Edelkastanie","fr_name":"châtaignier","lat_name":"Castanea sativa","has_h0":false},
  {"code":"Erl","group":"laubbaum","de_name":"Erlen","fr_name":"aulnes","lat_name":"Alnus spp.","has_h0":false},
  {"code":"Hbu","group":"laubbaum","de_name":"Hainbuche","fr_name":"charme","lat_name":"Carpinus betulus","has_h0":false},
  {"code":"Ki","group":"laubbaum","de_name":"Kirsche","fr_name":"merisier","lat_name":"Prunus avium","has_h0":false},
  {"code":"Me","group":"laubbaum","de_name":"Mehlbeere","fr_name":"sorbier","lat_name":"Sorbus aria","has_h0":false},
  {"code":"Vb","group":"laubbaum","de_name":"Vogelbeere","fr_name":"sorbier des oiseleurs","lat_name":"Sorbus aucuparia","has_h0":false},
  {"code":"Wei","group":"laubbaum","de_name":"Weiden","fr_name":"saules","lat_name":"Salix spp.","has_h0":false},
  {"code":"Ul","group":"laubbaum","de_name":"Ulmen","fr_name":"ormes","lat_name":"Ulmus spp.","has_h0":false},
  {"code":"üLb","group":"laubbaum","de_name":"Übrige Laubbäume","fr_name":"autres feuillus","lat_name":"—","has_h0":false}
];

const DATA_CANTONS = [
  {"code":"AG","name":"Aargau"},{"code":"AI","name":"Appenzell Innerrhoden"},{"code":"AR","name":"Appenzell Ausserrhoden"},
  {"code":"BE","name":"Bern"},{"code":"BL","name":"Basel-Landschaft"},{"code":"BS","name":"Basel-Stadt"},
  {"code":"FR","name":"Fribourg"},{"code":"GE","name":"Genève"},{"code":"GL","name":"Glarus"},
  {"code":"GR","name":"Graubünden"},{"code":"JU","name":"Jura"},{"code":"LU","name":"Luzern"},
  {"code":"NE","name":"Neuchâtel"},{"code":"NW","name":"Nidwalden"},{"code":"OW","name":"Obwalden"},
  {"code":"SG","name":"St. Gallen"},{"code":"SH","name":"Schaffhausen"},{"code":"SO","name":"Solothurn"},
  {"code":"SZ","name":"Schwyz"},{"code":"TG","name":"Thurgau"},{"code":"TI","name":"Ticino"},
  {"code":"UR","name":"Uri"},{"code":"VD","name":"Vaud"},{"code":"VS","name":"Valais"},
  {"code":"ZG","name":"Zug"},{"code":"ZH","name":"Zürich"}
];

const DATA_CODES = {
  winterverbiss: [
    {code:"n",de_short:"Nicht verbissen",de_long:"Nicht verbissen, kein Schaden, normal gebildeter Endtrieb",fr_short:"Non abrouti",fr_long:"Non abrouti, pas de dégât, rameau terminal normal",image_ref:null,color:"#4caf50"},
    {code:"l",de_short:"Leichter Verbiss",de_long:"Leichter Verbiss; nur Terminalknospe, >50% des Triebes noch vorhanden",fr_short:"Léger",fr_long:"Léger; seul bourgeon terminal abrouti, >50% de la pousse encore là",image_ref:"winterverbiss/code_l_gaemse.jpeg",color:"#ffeb3b"},
    {code:"s",de_short:"Mittel bis stark",de_long:"Mittel bis starker Verbiss; grosse Teile abgefressen",fr_short:"Moyen à fort",fr_long:"Moyen à fort; grande partie abroutie",image_ref:"winterverbiss/code_s_tanne.jpeg",color:"#f44336"},
    {code:"a",de_short:"Andere Schäden",de_long:"Andere Schäden (Fegen, Holzschlag, Frost, Insekten)",fr_short:"Autres dégâts",fr_long:"Autres dégâts (frottis, coupe, gel, insectes)",image_ref:"winterverbiss/code_a_1.jpeg",color:"#ff9800"},
    {code:"d",de_short:"Dürr",de_long:"Dürrer Trieb oder dürres Ende (Gipfeldürre, Eschentriebsterben)",fr_short:"Sec",fr_long:"Rameau sec ou terminaison desséchée (descente de cime, chalarose)",image_ref:"winterverbiss/code_d.jpeg",color:"#9e9e9e"},
    {code:"o",de_short:"Kein Endtrieb",de_long:"Endtrieb nicht vorhanden",fr_short:"Pas de rameau terminal",fr_long:"Absence de rameau terminal",image_ref:"winterverbiss/code_o.jpeg",color:"#212121"},
    {code:"u",de_short:"Unklar",de_long:"Unklar was Endtrieb ist",fr_short:"Pas clair",fr_long:"Rameau terminal difficilement discernable",image_ref:null,color:"#ffffff"}
  ],
  sommerverbiss: [
    {code:"0",de_short:"Kein Verbiss",de_long:"Kein Verbiss, kein Schaden",fr_short:"Non abrouti",fr_long:"Non abrouti, pas de dégât",image_ref:null,color:"#4caf50"},
    {code:"1",de_short:"Sommerverbiss",de_long:"Verbiss während Vegetationssaison (vor Verholzung)",fr_short:"Abroutissement estival",fr_long:"Abroutissement pendant période de végétation (avant lignification)",image_ref:"sommerverbiss/code_1_foto1.jpeg",color:"#f44336"},
    {code:"u",de_short:"Unklar",de_long:"Unklar, resp. kein Endtrieb vorhanden",fr_short:"Pas clair",fr_long:"Pas clair ou pas de rameau terminal",image_ref:null,color:"#ffffff"}
  ]
};

const DATA_I18N = {
  de: {
    app:{title:"Verjüngungsinventur",subtitle:"nach WSL-Methodik (Film 2020)",lang_switch:"FR"},
    nav:{new_plot:"Neuer Probekreis",plots:"Alle Probekreise",export:"Daten exportieren",help:"Hilfe / Info"},
    header:{title:"Probekreis-Metadaten",canton:"Kanton",transect:"Transekt",plot:"Probe",date:"Aufnahmedatum",slope:"Neigung [%]",shading:"Beschattung [%]",team:"Personen",regen_area:"Verj.-günst. Flächenanteil [%]"},
    tree:{title:"Baumaufnahme",species:"Baumart",height_class:"Höhenklasse",distance:"Distanz zum Zentrum [m]",tree_length:"Baumlänge [cm]",terminal_shoot:"Endtrieblänge [cm]",winter_browsing:"Winterverbiss",summer_browsing:"Sommerverbiss",other_damage:"Andere Schäden",remarks:"Bemerkungen",summary:"Zusammenfassung"},
    species_groups:{nadelbaum:"Immergrüne Nadelbäume",laubbaum:"Laubbäume und Lärche"},
    height_classes:{H0:"H0: < 9.5 cm (nur Tanne)",H1:"H1: 10 – 39.5 cm",H2:"H2: 40 – 69.5 cm",H3:"H3: 70 – 99.5 cm",H4:"H4: 100 – 130 cm"},
    help:{slope:"Durchschnittliche Hangneigung im 5m-Umkreis",shading:"Anteil des Himmels durch Kronendach/Topographie abgedeckt, auf 130 cm, 5%-genau",shading_explanation:"Schwarzanteil = Beschattung, geschätzt auf 130 cm über Boden",regen_area:"Flächenanteil wo Verjüngung aufkommen kann (OHNE Wege, Gewässer, Holzpolter, dichtes Gestrüpp)",distance:"Schrägdistanz vom Probekreiszentrum zum Fusspunkt des Bäumchens",tree_length:"Länge entlang Stamm, inkl. Endtrieb 2025, OHNE frischen Austrieb 2026, OHNE Knospe",terminal_shoot:"Endtrieb 2025 (im 2025 gebildet), gestreckt, bis Knospenschuppennarbe",terminal_shoot_zero:"0 = kein Trieb gebildet",johannistrieb:"Nur bis letzte Knospenschuppennarbe messen. Johannistriebe werden NICHT dazugezählt.",johannistrieb_title:"Johannistrieb / Ersatztrieb",endtrieb_info:"Endtrieb-Messung",other_species:"Welche Art genau?",delayed:"verzögert",animal_type:"Tierart (falls nicht Wild)",max_trees_warning:"Bereits 2 Bäumchen für diese Baumart × Höhenklasse erfasst!",height_mismatch:"Baumlänge passt nicht zur Höhenklasse"},
    validation:{required:"Pflichtfeld",range:"Wert ausserhalb des gültigen Bereichs",height_mismatch:"Baumlänge passt nicht zur gewählten Höhenklasse",invalid_date:"Ungültiges Datum"},
    buttons:{save:"Speichern",update:"Aktualisieren",next:"Weiter",back:"Zurück",delete:"Löschen",add_tree:"Neues Bäumchen erfassen",export:"Exportieren",continue_trees:"Weiter zu Baumaufnahme",edit_header:"Header bearbeiten",back_to_plots:"Zurück zur Plot-Liste",correct:"Korrigieren",more_images:"Mehr Bilder",download:"Herunterladen",share:"Teilen",delete_all:"Alle Daten löschen",cancel:"Abbrechen",confirm:"Bestätigen"},
    confirm:{delete:"Wirklich löschen?",delete_all_title:"Alle Daten löschen",delete_all_msg:"Alle {count} Probekreise mit {trees} Bäumchen werden unwiderruflich gelöscht.",delete_all_confirm:"Zum Bestätigen 'LÖSCHEN' eingeben",delete_all_keyword:"LÖSCHEN"},
    export:{title:"Daten exportieren",format:"Format",csv:"CSV (Excel-kompatibel)",json:"JSON",scope:"Umfang",all_plots:"Alle Probekreise",single_plot:"Einzelner Probekreis",no_data:"Keine Daten zum Exportieren vorhanden."},
    plot_list:{title:"Alle Probekreise",empty:"Noch keine Probekreise erfasst.",trees_count:"{count} Bäumchen",transect_label:"T",plot_label:"P"},
    plot_overview:{title:"Probekreis-Übersicht",empty:"Noch keine Bäumchen erfasst.",col_species:"Art",col_hk:"HK",col_dist:"Dist",col_length:"Länge",col_shoot:"ET",col_wv:"WV",col_sv:"SV"},
    about:{title:"Über diese App",methodology:"Diese App basiert auf der Verjüngungsinventur-Anleitung von A.D. Kupferschmid, WSL (rev. 1.3.2026).",film:"Instruktionsfilm WSL 2020",version:"App-Version",contact:"Kontakt",offline_ready:"Offline-fähig",online:"Online",offline:"Offline"},
    search:{placeholder:"Baumart suchen..."}
  },
  fr: {
    app:{title:"Inventaire du rajeunissement",subtitle:"selon méthodologie WSL (Film 2020)",lang_switch:"DE"},
    nav:{new_plot:"Nouvelle placette",plots:"Toutes les placettes",export:"Exporter les données",help:"Aide / Info"},
    header:{title:"Métadonnées de la placette",canton:"Canton",transect:"Transect",plot:"Placette",date:"Date du relevé",slope:"Pente [%]",shading:"Degré de recouvrement [%]",team:"Équipe",regen_area:"Zone favorable à la régénération [%]"},
    tree:{title:"Relevé d'arbre",species:"Essence",height_class:"Classe de hauteur",distance:"Distance au centre [m]",tree_length:"Longueur de l'arbre [cm]",terminal_shoot:"Longueur rameau terminal [cm]",winter_browsing:"Abroutissement hivernal",summer_browsing:"Abroutissement estival",other_damage:"Autres dégâts",remarks:"Remarques",summary:"Résumé"},
    species_groups:{nadelbaum:"Résineux sempervirents",laubbaum:"Feuillus et mélèze"},
    height_classes:{H0:"H0: < 9.5 cm (sapin uniquement)",H1:"H1: 10 – 39.5 cm",H2:"H2: 40 – 69.5 cm",H3:"H3: 70 – 99.5 cm",H4:"H4: 100 – 130 cm"},
    help:{slope:"Pente moyenne dans un rayon de 5 m",shading:"Part du ciel cachée par la canopée/topographie, à 130 cm, précision 5%",shading_explanation:"Part noire = degré de recouvrement, estimé à 130 cm au-dessus du sol",regen_area:"Part de surface favorable au rajeunissement (SANS chemins, cours d'eau, piles de bois, broussailles denses)",distance:"Distance oblique du centre de la placette au pied de l'arbre",tree_length:"Longueur le long de la tige, y compris rameau terminal 2025, SANS pousse 2026, SANS bourgeon",terminal_shoot:"Rameau terminal 2025, de la base du bourgeon à la cicatrice des écailles",terminal_shoot_zero:"0 = aucun rameau formé",johannistrieb:"Mesurer uniquement jusqu'à la dernière cicatrice de bourgeon. Les pousses proleptiques ne sont PAS comptées.",johannistrieb_title:"Pousse proleptique / Rameau de remplacement",endtrieb_info:"Mesure du rameau terminal",other_species:"Quelle essence exactement?",delayed:"retardé",animal_type:"Espèce animale (si autre que gibier)",max_trees_warning:"Déjà 2 arbres relevés pour cette essence × classe de hauteur!",height_mismatch:"La longueur ne correspond pas à la classe de hauteur"},
    validation:{required:"Champ obligatoire",range:"Valeur hors de la plage autorisée",height_mismatch:"La longueur de l'arbre ne correspond pas à la classe de hauteur choisie",invalid_date:"Date invalide"},
    buttons:{save:"Enregistrer",update:"Mettre à jour",next:"Suivant",back:"Retour",delete:"Supprimer",add_tree:"Relever un nouvel arbre",export:"Exporter",continue_trees:"Continuer avec le relevé",edit_header:"Modifier l'en-tête",back_to_plots:"Retour à la liste",correct:"Corriger",more_images:"Plus d'images",download:"Télécharger",share:"Partager",delete_all:"Supprimer toutes les données",cancel:"Annuler",confirm:"Confirmer"},
    confirm:{delete:"Vraiment supprimer?",delete_all_title:"Supprimer toutes les données",delete_all_msg:"Les {count} placettes avec {trees} arbres seront supprimées irréversiblement.",delete_all_confirm:"Taper 'SUPPRIMER' pour confirmer",delete_all_keyword:"SUPPRIMER"},
    export:{title:"Exporter les données",format:"Format",csv:"CSV (compatible Excel)",json:"JSON",scope:"Portée",all_plots:"Toutes les placettes",single_plot:"Placette individuelle",no_data:"Aucune donnée à exporter."},
    plot_list:{title:"Toutes les placettes",empty:"Aucune placette relevée.",trees_count:"{count} arbres",transect_label:"T",plot_label:"P"},
    plot_overview:{title:"Aperçu de la placette",empty:"Aucun arbre relevé.",col_species:"Ess.",col_hk:"CH",col_dist:"Dist",col_length:"Long.",col_shoot:"RT",col_wv:"AH",col_sv:"AE"},
    about:{title:"À propos",methodology:"Cette application est basée sur les instructions d'inventaire du rajeunissement de A.D. Kupferschmid, WSL (rév. 1.3.2026).",film:"Film d'instruction WSL 2020",version:"Version de l'app",contact:"Contact",offline_ready:"Disponible hors ligne",online:"En ligne",offline:"Hors ligne"},
    search:{placeholder:"Chercher une essence..."}
  }
};

// ============================================================
// IMAGE BASE PATH (auto-detect)
// ============================================================
function getImageBase() {
  var scripts = document.getElementsByTagName('script');
  for (var i = 0; i < scripts.length; i++) {
    var src = scripts[i].src;
    if (src && src.indexOf('app.js') !== -1) {
      return src.replace('app.js', 'images/');
    }
  }
  return 'images/';
}
var IMG_BASE = getImageBase();

// ============================================================
// GLOBAL STATE
// ============================================================
var APP = {
  lang: localStorage.getItem('verbiss-lang') || 'de',
  i18n: {},
  species: DATA_SPECIES,
  cantons: DATA_CANTONS,
  codes: DATA_CODES,
  currentPlotId: null,
  currentPlot: null,
  editingTreeIndex: null,
  treeFormStep: 0,
  treeFormData: {},
  screens: []
};

// ============================================================
// BOOT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  try {
    APP.i18n = DATA_I18N[APP.lang];
    renderApp();
    navigateTo('plot-list');
    registerSW();
    updateOnlineStatus();
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
  } catch (e) {
    document.getElementById('app').innerHTML = '<div style="padding:20px;color:red"><h2>Fehler beim Laden</h2><pre>' + e.message + '\n' + e.stack + '</pre></div>';
  }
});

function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function(){});
  }
}

function updateOnlineStatus() {
  var el = document.getElementById('online-status');
  if (!el) return;
  if (navigator.onLine) {
    el.className = 'offline-indicator online';
    el.textContent = t('about.online');
  } else {
    el.className = 'offline-indicator offline';
    el.textContent = t('about.offline');
  }
}

// ============================================================
// I18N
// ============================================================
function t(key) {
  var keys = key.split('.');
  var val = APP.i18n;
  for (var i = 0; i < keys.length; i++) { if (val) val = val[keys[i]]; }
  return val || key;
}

function switchLang() {
  APP.lang = APP.lang === 'de' ? 'fr' : 'de';
  localStorage.setItem('verbiss-lang', APP.lang);
  APP.i18n = DATA_I18N[APP.lang];
  var currentScreen = APP.screens[APP.screens.length - 1] || 'plot-list';
  renderApp();
  navigateTo(currentScreen);
}

function speciesName(code) {
  var sp = APP.species.find(function(s){return s.code===code;});
  if (!sp) return code;
  return APP.lang === 'de' ? sp.de_name : sp.fr_name;
}

function browsingText(type, code, short) {
  var list = APP.codes[type] || [];
  var item = list.find(function(c){return c.code===code;});
  if (!item) return code;
  var field = short ? (APP.lang === 'de' ? 'de_short' : 'fr_short') : (APP.lang === 'de' ? 'de_long' : 'fr_long');
  return item[field] || code;
}

// ============================================================
// INDEXEDDB STORAGE
// ============================================================
var DB_NAME = 'verbissinventur';
var DB_VERSION = 1;
var STORE = 'plots';
var dbInstance = null;

function openDB() {
  return new Promise(function(resolve, reject) {
    if (dbInstance) { resolve(dbInstance); return; }
    var req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = function(e) {
      var db = e.target.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = function(e) { dbInstance = e.target.result; resolve(dbInstance); };
    req.onerror = function(e) { reject(e.target.error); };
  });
}

function dbSavePlot(plot) {
  return openDB().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(STORE, 'readwrite');
      var store = tx.objectStore(STORE);
      plot.updated = new Date().toISOString();
      if (!plot.id) {
        plot.created = plot.updated;
        delete plot.id;
        var req = store.add(plot);
        req.onsuccess = function() { plot.id = req.result; resolve(plot.id); };
        req.onerror = function() { reject(req.error); };
      } else {
        var req2 = store.put(plot);
        req2.onsuccess = function() { resolve(plot.id); };
        req2.onerror = function() { reject(req2.error); };
      }
    });
  });
}

function dbGetPlot(id) {
  return openDB().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(STORE, 'readonly');
      var req = tx.objectStore(STORE).get(id);
      req.onsuccess = function() { resolve(req.result); };
      req.onerror = function() { reject(req.error); };
    });
  });
}

function dbGetAllPlots() {
  return openDB().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(STORE, 'readonly');
      var req = tx.objectStore(STORE).getAll();
      req.onsuccess = function() { resolve(req.result || []); };
      req.onerror = function() { reject(req.error); };
    });
  });
}

function dbDeletePlot(id) {
  return openDB().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(STORE, 'readwrite');
      var req = tx.objectStore(STORE).delete(id);
      req.onsuccess = function() { resolve(); };
      req.onerror = function() { reject(req.error); };
    });
  });
}

function dbDeleteAll() {
  return openDB().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(STORE, 'readwrite');
      var req = tx.objectStore(STORE).clear();
      req.onsuccess = function() { resolve(); };
      req.onerror = function() { reject(req.error); };
    });
  });
}

function autoSave() {
  if (APP.currentPlot) {
    return dbSavePlot(APP.currentPlot);
  }
  return Promise.resolve();
}

// ============================================================
// NAVIGATION
// ============================================================
function navigateTo(screen) {
  APP.screens.push(screen);
  var all = document.querySelectorAll('.screen');
  for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
  var el = document.getElementById('screen-' + screen);
  if (el) {
    el.classList.add('active');
    renderScreen(screen);
  }
  updateBackButton();
  window.scrollTo(0, 0);
}

function goBack() {
  if (APP.screens.length > 1) {
    APP.screens.pop();
    var prev = APP.screens[APP.screens.length - 1];
    var all = document.querySelectorAll('.screen');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
    var el = document.getElementById('screen-' + prev);
    if (el) {
      el.classList.add('active');
      renderScreen(prev);
    }
    updateBackButton();
    window.scrollTo(0, 0);
  }
}

function updateBackButton() {
  var btn = document.getElementById('back-btn');
  if (btn) btn.style.display = APP.screens.length > 1 ? 'flex' : 'none';
}

// ============================================================
// RENDER APP SHELL
// ============================================================
function renderApp() {
  var root = document.getElementById('app');
  root.innerHTML =
    '<header class="app-header">' +
      '<button class="back-btn" id="back-btn" onclick="goBack()" style="display:none">&#8592;</button>' +
      '<h1>' + t('app.title') + '<span class="subtitle">' + t('app.subtitle') + '</span></h1>' +
      '<span class="offline-indicator online" id="online-status">' + t('about.online') + '</span>' +
      '<button class="lang-btn" onclick="switchLang()">' + t('app.lang_switch') + '</button>' +
    '</header>' +
    '<main class="app-content">' +
      '<div id="screen-plot-list" class="screen"></div>' +
      '<div id="screen-header-form" class="screen"></div>' +
      '<div id="screen-plot-overview" class="screen"></div>' +
      '<div id="screen-tree-form" class="screen"></div>' +
      '<div id="screen-export" class="screen"></div>' +
      '<div id="screen-help" class="screen"></div>' +
    '</main>' +
    '<div id="modal-overlay" class="modal-overlay hidden" onclick="closeModal()">' +
      '<div class="modal-content" id="modal-content" onclick="event.stopPropagation()"></div>' +
    '</div>';
}

function renderScreen(screen) {
  switch (screen) {
    case 'plot-list': renderPlotList(); break;
    case 'header-form': renderHeaderForm(); break;
    case 'plot-overview': renderPlotOverview(); break;
    case 'tree-form': renderTreeForm(); break;
    case 'export': renderExportPanel(); break;
    case 'help': renderHelpPage(); break;
  }
}

// ============================================================
// SCREEN: PLOT LIST
// ============================================================
function renderPlotList() {
  var el = document.getElementById('screen-plot-list');
  dbGetAllPlots().then(function(plots) {
    var html = '<h2 class="card-title" style="margin-bottom:16px">' + t('plot_list.title') + '</h2>';
    if (plots.length === 0) {
      html += '<div class="empty-state"><div class="icon">🌲</div><p>' + t('plot_list.empty') + '</p></div>';
    } else {
      plots.sort(function(a,b){return (b.updated||'').localeCompare(a.updated||'');});
      for (var i = 0; i < plots.length; i++) {
        var plot = plots[i];
        var h = plot.header || {};
        var tc = (plot.trees || []).length;
        html += '<div class="plot-item" onclick="openPlot(' + plot.id + ')">' +
          '<div class="plot-info"><div class="plot-meta">' + (h.canton||'—') + ' | ' + t('plot_list.transect_label') + (h.transect||'?') + ' | ' + t('plot_list.plot_label') + ' ' + (h.plot||'?') + '</div>' +
          '<div class="plot-detail">' + (h.date||'—') + ' · ' + (h.team||'') + '</div></div>' +
          '<span class="plot-count">' + tc + ' 🌱</span>' +
          '<button class="delete-btn" onclick="event.stopPropagation(); confirmDeletePlot(' + plot.id + ')" title="' + t('buttons.delete') + '">✕</button></div>';
      }
    }
    html += '<div style="margin-top:20px;display:flex;flex-direction:column;gap:10px">' +
      '<button class="btn btn-primary" onclick="newPlot()">+ ' + t('nav.new_plot') + '</button>' +
      '<button class="btn btn-secondary" onclick="navigateTo(\'export\')">' + t('nav.export') + '</button>' +
      '<button class="btn btn-secondary" onclick="navigateTo(\'help\')">' + t('nav.help') + '</button></div>';
    el.innerHTML = html;
  });
}

function newPlot() {
  var today = new Date().toISOString().split('T')[0];
  APP.currentPlot = {
    header: {canton:'BE',transect:1,plot:'A1',date:today,slope:'',shading:'',team:'',regenArea:''},
    trees: []
  };
  dbSavePlot(APP.currentPlot).then(function(id) {
    APP.currentPlot.id = id;
    APP.currentPlotId = id;
    navigateTo('header-form');
  });
}

function openPlot(id) {
  dbGetPlot(id).then(function(plot) {
    APP.currentPlot = plot;
    APP.currentPlotId = id;
    APP.screens = ['plot-list'];
    navigateTo('plot-overview');
  });
}

function confirmDeletePlot(id) {
  if (confirm(t('confirm.delete'))) {
    dbDeletePlot(id).then(function() { renderPlotList(); });
  }
}

// ============================================================
// SCREEN: HEADER FORM
// ============================================================
function renderHeaderForm() {
  var el = document.getElementById('screen-header-form');
  var h = (APP.currentPlot && APP.currentPlot.header) || {};
  var cantonOpts = APP.cantons.map(function(c){return '<option value="'+c.code+'"'+(c.code===h.canton?' selected':'')+'>'+c.code+' – '+c.name+'</option>';}).join('');
  var transectOpts = '';
  for (var n=1;n<=10;n++) transectOpts += '<option value="'+n+'"'+(n==h.transect?' selected':'')+'>'+n+'</option>';
  var plotCodes = ['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5'];
  var plotOpts = plotCodes.map(function(p){return '<option value="'+p+'"'+(p===h.plot?' selected':'')+'>'+p+'</option>';}).join('');

  el.innerHTML = '<div class="card">' +
    '<h2 class="card-title">' + t('header.title') + '</h2>' +
    '<div class="form-group" id="fg-canton"><label>' + t('header.canton') + '</label><select id="hf-canton" onchange="onHeaderChange()">' + cantonOpts + '</select></div>' +
    '<div class="form-group" id="fg-transect"><label>' + t('header.transect') + '</label><select id="hf-transect" onchange="onHeaderChange()">' + transectOpts + '</select></div>' +
    '<div class="form-group" id="fg-plot"><label>' + t('header.plot') + '</label><select id="hf-plot" onchange="onHeaderChange()">' + plotOpts + '</select></div>' +
    '<div class="form-group" id="fg-date"><label>' + t('header.date') + '</label><input type="date" id="hf-date" value="' + (h.date||'') + '" onchange="onHeaderChange()"></div>' +
    '<div class="form-group" id="fg-slope"><label>' + t('header.slope') + '</label><div class="help-text">' + t('help.slope') + '</div><div class="input-with-unit"><input type="number" id="hf-slope" min="0" max="100" step="1" value="' + (h.slope!=null&&h.slope!==''?h.slope:'') + '" oninput="onHeaderChange()" inputmode="numeric"><span class="unit">%</span></div></div>' +
    '<div class="form-group" id="fg-shading"><label>' + t('header.shading') + '</label><div class="help-text">' + t('help.shading') + '</div><div id="shading-picker-container"></div></div>' +
    '<div class="form-group" id="fg-team"><label>' + t('header.team') + '</label><input type="text" id="hf-team" value="' + (h.team||'') + '" placeholder="z.B. MJ + PE" oninput="onHeaderChange()"></div>' +
    '<div class="form-group" id="fg-regen"><label>' + t('header.regen_area') + '</label><div class="help-text">' + t('help.regen_area') + '</div><div class="input-with-unit"><input type="number" id="hf-regen" min="0" max="100" step="1" value="' + (h.regenArea!=null&&h.regenArea!==''?h.regenArea:'') + '" oninput="onHeaderChange()" inputmode="numeric"><span class="unit">%</span></div></div>' +
    '<button class="btn btn-primary" id="hf-continue" onclick="continueToTrees()">' + t('buttons.continue_trees') + '</button></div>';

  renderShadingPicker(h.shading != null && h.shading !== '' ? h.shading : '');
  validateHeader();
}

function renderShadingPicker(value) {
  var container = document.getElementById('shading-picker-container');
  if (!container) return;
  var val = value !== '' ? Number(value) : 50;
  var refs = [
    {pct:46,file:'beschattung_46pct.jpeg'},{pct:55,file:'beschattung_55pct.jpeg'},
    {pct:67,file:'beschattung_67pct.jpeg'},{pct:76,file:'beschattung_76pct.jpeg'},
    {pct:87,file:'beschattung_87pct.jpeg'},{pct:91,file:'beschattung_91pct.jpeg'}
  ];
  var closestRef = refs.reduce(function(prev,curr){return Math.abs(curr.pct-val)<Math.abs(prev.pct-val)?curr:prev;});

  container.innerHTML = '<div class="shading-slider-container">' +
    '<div class="shading-value" id="shading-display">' + (value !== '' ? val + '%' : '—') + '</div>' +
    '<input type="range" class="shading-slider" id="shading-slider" min="0" max="100" step="5" value="' + val + '" oninput="onShadingChange(this.value)"></div>' +
    '<div class="help-text" style="text-align:center;margin-bottom:8px">' + t('help.shading_explanation') + '</div>' +
    '<div class="shading-ref-grid">' +
    refs.map(function(r){return '<div class="shading-ref '+(r.pct===closestRef.pct?'closest':'')+'" onclick="onShadingRefClick('+r.pct+')">' +
      '<img src="'+IMG_BASE+'beschattung/'+r.file+'" alt="'+r.pct+'%" loading="lazy" onclick="showImageModal(\''+IMG_BASE+'beschattung/'+r.file+'\',\''+r.pct+'%\'); event.stopPropagation();">' +
      '<div class="label">'+r.pct+'%</div></div>';}).join('') +
    '</div>';
}

function onShadingChange(val) {
  var v = Math.round(Number(val)/5)*5;
  document.getElementById('shading-display').textContent = v + '%';
  document.getElementById('shading-slider').value = v;
  var refs = [46,55,67,76,87,91];
  var closest = refs.reduce(function(prev,curr){return Math.abs(curr-v)<Math.abs(prev-v)?curr:prev;});
  var els = document.querySelectorAll('.shading-ref');
  for (var i=0;i<els.length;i++) {
    var lbl = els[i].querySelector('.label');
    els[i].classList.toggle('closest', lbl && lbl.textContent === closest+'%');
  }
  if (APP.currentPlot) { APP.currentPlot.header.shading = v; autoSave(); }
  validateHeader();
}

function onShadingRefClick(pct) {
  var rounded = Math.round(pct/5)*5;
  onShadingChange(rounded);
  document.getElementById('shading-slider').value = rounded;
}

function onHeaderChange() {
  if (!APP.currentPlot) return;
  var h = APP.currentPlot.header;
  h.canton = (document.getElementById('hf-canton')||{}).value || '';
  h.transect = Number((document.getElementById('hf-transect')||{}).value || 1);
  h.plot = (document.getElementById('hf-plot')||{}).value || '';
  h.date = (document.getElementById('hf-date')||{}).value || '';
  var slopeEl = document.getElementById('hf-slope');
  h.slope = slopeEl && slopeEl.value !== '' ? Number(slopeEl.value) : '';
  h.team = (document.getElementById('hf-team')||{}).value || '';
  var regenEl = document.getElementById('hf-regen');
  h.regenArea = regenEl && regenEl.value !== '' ? Number(regenEl.value) : '';
  autoSave();
  validateHeader();
}

function validateHeader() {
  var h = (APP.currentPlot && APP.currentPlot.header) || {};
  var required = {canton:h.canton,transect:h.transect,plot:h.plot,date:h.date,slope:h.slope,shading:h.shading};
  var allValid = true;
  var keys = Object.keys(required);
  for (var i=0;i<keys.length;i++) {
    var key = keys[i]; var val = required[key];
    var fg = document.getElementById('fg-'+key);
    if (!fg) continue;
    var isValid = val !== '' && val !== undefined && val !== null;
    fg.classList.toggle('error', !isValid);
    fg.classList.toggle('valid', isValid);
    if (!isValid) allValid = false;
  }
  var btn = document.getElementById('hf-continue');
  if (btn) btn.disabled = !allValid;
}

function continueToTrees() { navigateTo('plot-overview'); }

// ============================================================
// SCREEN: PLOT OVERVIEW
// ============================================================
function renderPlotOverview() {
  var el = document.getElementById('screen-plot-overview');
  if (!APP.currentPlot) { navigateTo('plot-list'); return; }
  var h = APP.currentPlot.header || {};
  var trees = APP.currentPlot.trees || [];
  var ot = APP.i18n.plot_overview;

  var html = '<div class="card"><h2 class="card-title">' + ot.title + '</h2>' +
    '<div style="font-size:0.85rem;color:var(--gray-dark);margin-bottom:12px">' + h.canton + ' | T' + h.transect + ' | ' + h.plot + ' | ' + h.date + '</div>';

  if (trees.length === 0) {
    html += '<div class="empty-state"><div class="icon">🌱</div><p>' + ot.empty + '</p></div>';
  } else {
    html += '<table class="plot-table"><thead><tr><th>' + ot.col_species + '</th><th>' + ot.col_hk + '</th><th>' + ot.col_dist + '</th><th>' + ot.col_length + '</th><th>' + ot.col_shoot + '</th><th>' + ot.col_wv + '</th><th>' + ot.col_sv + '</th></tr></thead><tbody>';
    for (var i=0;i<trees.length;i++) {
      var tree = trees[i];
      var wvColor = getWVColor(tree.winterBrowsing);
      html += '<tr onclick="editTree('+i+')">' +
        '<td><strong>'+tree.species+'</strong></td><td>'+tree.heightClass+'</td><td>'+(tree.distance!=null?tree.distance:'')+'</td><td>'+(tree.treeLength!=null?tree.treeLength:'')+'</td><td>'+(tree.terminalShoot!=null?tree.terminalShoot:'')+'</td>' +
        '<td><span class="wv-badge" style="background:'+wvColor+'">'+(tree.winterBrowsing||'')+'</span></td><td>'+(tree.summerBrowsing||'')+'</td></tr>';
    }
    html += '</tbody></table>';
  }

  html += '</div><div style="display:flex;flex-direction:column;gap:10px;margin-top:16px">' +
    '<button class="btn btn-primary" onclick="newTree()">+ ' + t('buttons.add_tree') + '</button>' +
    '<button class="btn btn-secondary" onclick="navigateTo(\'header-form\')">' + t('buttons.edit_header') + '</button>' +
    '<button class="btn btn-secondary" onclick="APP.screens=[\'plot-list\'];navigateTo(\'plot-list\')">' + t('buttons.back_to_plots') + '</button></div>';
  el.innerHTML = html;
}

function getWVColor(code) {
  var colors = {n:'#4caf50',l:'#ffeb3b',s:'#f44336',a:'#ff9800',d:'#9e9e9e',o:'#212121',u:'#cccccc'};
  return colors[code] || '#cccccc';
}

function newTree() {
  APP.editingTreeIndex = null;
  APP.treeFormStep = 0;
  APP.treeFormData = {species:'',heightClass:'',distance:'',treeLength:'',terminalShoot:'',winterBrowsing:'',summerBrowsing:'',otherDamage:'',remarks:'',otherSpeciesName:''};
  navigateTo('tree-form');
}

function editTree(index) {
  APP.editingTreeIndex = index;
  APP.treeFormStep = 0;
  var src = APP.currentPlot.trees[index];
  APP.treeFormData = {};
  var keys = Object.keys(src);
  for (var i=0;i<keys.length;i++) APP.treeFormData[keys[i]] = src[keys[i]];
  navigateTo('tree-form');
}

// ============================================================
// SCREEN: TREE FORM (Step-by-Step)
// ============================================================
var TREE_STEPS = ['species','measurements','winter-browsing','summer-browsing','remarks','summary'];

function renderTreeForm() {
  var el = document.getElementById('screen-tree-form');
  var step = APP.treeFormStep;
  var html = '<div class="step-indicator">';
  for (var i=0;i<TREE_STEPS.length;i++) html += '<div class="step-dot '+(i<step?'completed':'')+' '+(i===step?'active':'')+'"></div>';
  html += '</div><div class="card">';

  switch (TREE_STEPS[step]) {
    case 'species': html += renderSpeciesStep(); break;
    case 'measurements': html += renderMeasurementsStep(); break;
    case 'winter-browsing': html += renderWinterBrowsingStep(); break;
    case 'summer-browsing': html += renderSummerBrowsingStep(); break;
    case 'remarks': html += renderRemarksStep(); break;
    case 'summary': html += renderSummaryStep(); break;
  }

  html += '</div><div class="step-nav">';
  if (step > 0) html += '<button class="btn btn-secondary" onclick="treeStepBack()">'+t('buttons.back')+'</button>';
  if (step < TREE_STEPS.length-1) html += '<button class="btn btn-primary" id="tree-next-btn" onclick="treeStepNext()"'+(canProceedTreeStep()?'':' disabled')+'>'+t('buttons.next')+'</button>';
  html += '</div>';
  el.innerHTML = html;
}

function treeStepNext() {
  if (TREE_STEPS[APP.treeFormStep]==='winter-browsing') {
    var wv = APP.treeFormData.winterBrowsing;
    if (wv==='o'||wv==='u') { APP.treeFormData.summerBrowsing='u'; APP.treeFormStep+=2; renderTreeForm(); return; }
  }
  APP.treeFormStep++;
  renderTreeForm();
}

function treeStepBack() {
  if (TREE_STEPS[APP.treeFormStep]==='remarks'&&(APP.treeFormData.winterBrowsing==='o'||APP.treeFormData.winterBrowsing==='u')) {
    APP.treeFormStep = TREE_STEPS.indexOf('winter-browsing');
  } else { APP.treeFormStep--; }
  renderTreeForm();
}

function canProceedTreeStep() {
  var step = TREE_STEPS[APP.treeFormStep]; var d = APP.treeFormData;
  switch (step) {
    case 'species': return d.species!=='';
    case 'measurements':
      var distOk = d.distance!==''&&Number(d.distance)>=0&&Number(d.distance)<=5;
      var lenOk = d.treeLength!==''&&Number(d.treeLength)>=0.5&&Number(d.treeLength)<=130;
      var shootOk = d.terminalShoot!==''&&Number(d.terminalShoot)>=0;
      var hkOk = d.heightClass!=='';
      return distOk&&lenOk&&shootOk&&hkOk;
    case 'winter-browsing': return d.winterBrowsing!=='';
    case 'summer-browsing': return d.summerBrowsing!=='';
    case 'remarks': return true;
    default: return true;
  }
}

function renderSpeciesStep() {
  var search = APP.treeFormData._searchFilter || '';
  var groups = {nadelbaum:[],laubbaum:[]};
  for (var i=0;i<APP.species.length;i++) {
    var sp = APP.species[i];
    var name = APP.lang==='de'?sp.de_name:sp.fr_name;
    if (search&&sp.code.toLowerCase().indexOf(search.toLowerCase())===-1&&name.toLowerCase().indexOf(search.toLowerCase())===-1) continue;
    groups[sp.group].push(sp);
  }
  var html = '<h3 class="card-title">'+t('tree.species')+'</h3>';
  html += '<div class="species-search"><input type="text" placeholder="'+t('search.placeholder')+'" value="'+search+'" oninput="APP.treeFormData._searchFilter=this.value; renderTreeForm()"></div>';
  var groupKeys = ['nadelbaum','laubbaum'];
  for (var g=0;g<groupKeys.length;g++) {
    var gk = groupKeys[g]; var species = groups[gk];
    if (species.length===0) continue;
    html += '<div class="species-group-title">'+t('species_groups.'+gk)+'</div><div class="species-grid">';
    for (var j=0;j<species.length;j++) {
      var sp2 = species[j];
      var nm = APP.lang==='de'?sp2.de_name:sp2.fr_name;
      html += '<div class="species-btn '+(APP.treeFormData.species===sp2.code?'selected':'')+'" onclick="selectSpecies(\''+sp2.code+'\')">' +
        '<span class="code">'+sp2.code+'</span><span class="name">'+nm+'</span></div>';
    }
    html += '</div>';
  }
  return html;
}

function selectSpecies(code) {
  APP.treeFormData.species = code;
  var sp = APP.species.find(function(s){return s.code===code;});
  if (sp&&!sp.has_h0&&APP.treeFormData.heightClass==='H0') APP.treeFormData.heightClass='';
  renderTreeForm();
}

// ============================================================
// Auto Height-Class from tree length
// ============================================================
function autoHeightClass(len, speciesCode) {
  var sp = APP.species.find(function(s){return s.code===speciesCode;});
  var hasH0 = sp&&sp.has_h0;
  if (len<10) return hasH0 ? 'H0' : '';
  if (len<=39.5) return 'H1';
  if (len<=69.5) return 'H2';
  if (len<=99.5) return 'H3';
  if (len<=130) return 'H4';
  return '';
}

function checkHeightMismatch(hk,len) {
  var ranges = {H0:[0.5,9.5],H1:[10,39.5],H2:[40,69.5],H3:[70,99.5],H4:[100,130]};
  var range = ranges[hk]; if (!range) return false;
  return len<range[0]||len>range[1];
}

// ============================================================
// Combined Measurements Step
// ============================================================
function renderMeasurementsStep() {
  var d = APP.treeFormData;
  var sp = APP.species.find(function(s){return s.code===d.species;});
  var hasH0 = sp&&sp.has_h0;

  // Auto-derive HK when tree length changes (unless manually overridden)
  var autoHK = '';
  if (d.treeLength!=='') {
    autoHK = autoHeightClass(Number(d.treeLength), d.species);
  }
  // Set heightClass automatically if not manually overridden
  if (d.treeLength!=='' && !d._hkManualOverride) {
    d.heightClass = autoHK;
  }

  var html = '<h3 class="card-title">' + (APP.lang==='de'?'Messungen':'Mesures') + '</h3>';

  // 1. Distance
  html += '<div class="form-group"><label>'+t('tree.distance')+'</label>' +
    '<div class="help-text">'+t('help.distance')+'</div>' +
    '<div class="input-with-unit">' +
    '<input type="number" id="tf-distance" min="0" max="5" step="0.01" value="'+d.distance+'" inputmode="decimal" oninput="onMeasurementChange()">' +
    '<span class="unit">m</span><button class="info-btn" onclick="showDistanceInfo()">i</button></div></div>';

  // 2. Tree length
  html += '<div class="form-group"><label>'+t('tree.tree_length')+'</label>' +
    '<div class="help-text">'+t('help.tree_length')+'</div>' +
    '<div class="input-with-unit">' +
    '<input type="number" id="tf-treelength" min="0.5" max="130" step="0.5" value="'+d.treeLength+'" inputmode="decimal" oninput="onTreeLengthMeasChange()">' +
    '<span class="unit">cm</span></div></div>';

  // 3. Auto Height Class Badge
  if (d.heightClass) {
    var hkColor = '#2d5016';
    var isOverride = d._hkManualOverride;
    var mismatch = d.treeLength!=='' && checkHeightMismatch(d.heightClass, Number(d.treeLength));
    if (mismatch) hkColor = '#d32f2f';

    html += '<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:'+(mismatch?'#ffebee':'rgba(45,80,22,0.08)')+';border-radius:8px;margin-bottom:12px;border:2px solid '+(mismatch?'#d32f2f':hkColor)+'">' +
      '<span style="font-size:1.3rem;font-weight:700;color:'+hkColor+'">'+d.heightClass+'</span>' +
      '<span style="font-size:0.85rem;color:var(--gray-dark);flex:1">'+t('height_classes.'+d.heightClass)+'</span>' +
      (isOverride?'<span style="font-size:0.7rem;color:var(--orange);font-weight:600">'+(APP.lang==='de'?'manuell':'manuel')+'</span>':'<span style="font-size:0.7rem;color:var(--green-mid);font-weight:600">auto</span>') +
      '</div>';

    // Warning for max trees per species x HK
    var trees = (APP.currentPlot&&APP.currentPlot.trees)||[];
    var cnt = 0;
    for (var k=0;k<trees.length;k++) { if (trees[k].species===d.species&&trees[k].heightClass===d.heightClass&&k!==APP.editingTreeIndex) cnt++; }
    if (cnt>=2) html += '<div class="warning-msg" style="margin-bottom:12px">'+t('help.max_trees_warning')+' ('+cnt+'/2)</div>';

    if (mismatch && isOverride) {
      html += '<div class="warning-msg" style="margin-bottom:12px">'+t('help.height_mismatch')+'</div>';
    }
  } else if (d.treeLength!=='' && !hasH0 && Number(d.treeLength)<10) {
    html += '<div class="warning-msg" style="margin-bottom:12px">'+(APP.lang==='de'?'Baumlänge < 10 cm: H0 ist nur für Tanne (Ta) verfügbar. Bitte Höhenklasse manuell wählen.':'Longueur < 10 cm: H0 uniquement pour sapin (Ta). Veuillez choisir la classe manuellement.')+'</div>';
  }

  // Manual HK override buttons (compact)
  html += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:16px;flex-wrap:wrap">' +
    '<span style="font-size:0.75rem;color:var(--gray-dark)">'+(APP.lang==='de'?'HK manuell:':'CH manuel:')+'</span>';
  var allClasses = hasH0 ? ['H0','H1','H2','H3','H4'] : ['H1','H2','H3','H4'];
  for (var i=0;i<allClasses.length;i++) {
    var cls = allClasses[i];
    var isSelected = d.heightClass===cls && d._hkManualOverride;
    html += '<button style="padding:4px 10px;border-radius:6px;border:1px solid '+(isSelected?'var(--green-dark)':'var(--beige-dark)')+';background:'+(isSelected?'rgba(45,80,22,0.15)':'var(--white)')+';font-size:0.8rem;font-weight:600;cursor:pointer;min-height:32px" onclick="manualSetHK(\''+cls+'\')">'+cls+'</button>';
  }
  if (d._hkManualOverride) {
    html += '<button style="padding:4px 10px;border-radius:6px;border:1px solid var(--orange);background:var(--yellow-light);font-size:0.75rem;cursor:pointer;min-height:32px" onclick="resetAutoHK()">'+(APP.lang==='de'?'Auto':'Auto')+'</button>';
  }
  html += '</div>';

  // 4. Terminal shoot
  html += '<div class="form-group"><label>'+t('tree.terminal_shoot')+'</label>' +
    '<div class="help-text">'+t('help.terminal_shoot')+'</div>' +
    '<div class="help-text" style="color:var(--blue)">'+t('help.terminal_shoot_zero')+'</div>' +
    '<div class="input-with-unit">' +
    '<input type="number" id="tf-shoot" min="0" max="999" step="0.5" value="'+d.terminalShoot+'" inputmode="decimal" oninput="onMeasurementChange()">' +
    '<span class="unit">cm</span>' +
    '<button class="info-btn" onclick="showEndtriebInfo()">i</button>' +
    '<button class="info-btn" onclick="showJohannistriebInfo()" style="background:var(--orange)">J</button></div></div>';

  // Shoot > length warning
  if (d.terminalShoot!==''&&d.treeLength!==''&&Number(d.terminalShoot)>Number(d.treeLength)) {
    html += '<div class="warning-msg">'+(APP.lang==='de'?'Endtrieblänge > Baumlänge':'Longueur rameau terminal > longueur arbre')+'</div>';
  }

  return html;
}

function onMeasurementChange() {
  var d = APP.treeFormData;
  var distEl = document.getElementById('tf-distance');
  var shootEl = document.getElementById('tf-shoot');
  if (distEl) d.distance = distEl.value;
  if (shootEl) d.terminalShoot = shootEl.value;
  updateTreeNextBtn();
}

function onTreeLengthMeasChange() {
  var el = document.getElementById('tf-treelength');
  if (el) {
    APP.treeFormData.treeLength = el.value;
    if (!APP.treeFormData._hkManualOverride && el.value!=='') {
      APP.treeFormData.heightClass = autoHeightClass(Number(el.value), APP.treeFormData.species);
    }
  }
  updateTreeNextBtn();
  renderTreeForm();
}

function manualSetHK(hk) {
  APP.treeFormData.heightClass = hk;
  APP.treeFormData._hkManualOverride = true;
  renderTreeForm();
}

function resetAutoHK() {
  APP.treeFormData._hkManualOverride = false;
  if (APP.treeFormData.treeLength!=='') {
    APP.treeFormData.heightClass = autoHeightClass(Number(APP.treeFormData.treeLength), APP.treeFormData.species);
  }
  renderTreeForm();
}

function selectHeightClass(hk) { APP.treeFormData.heightClass=hk; renderTreeForm(); }

function showDistanceInfo() { showModal('<h3>'+t('tree.distance')+'</h3><img src="'+IMG_BASE+'messung/distanz_abc.png" alt="Distanzmessung"><p>'+t('help.distance')+'</p>'); }

function showEndtriebInfo() {
  showModal('<h3>'+t('help.endtrieb_info')+'</h3><img src="'+IMG_BASE+'messung/endtrieb_detail.jpeg" alt="Endtrieb Detail"><img src="'+IMG_BASE+'messung/endtrieb_branch.jpeg" alt="Endtrieb Ast"><img src="'+IMG_BASE+'messung/endtrieb_null_1.jpeg" alt="Endtrieb 0cm">');
}

function showJohannistriebInfo() {
  showModal('<h3>'+t('help.johannistrieb_title')+'</h3><img src="'+IMG_BASE+'messung/johannistrieb_1.jpeg" alt="J1"><img src="'+IMG_BASE+'messung/johannistrieb_2.jpeg" alt="J2"><img src="'+IMG_BASE+'messung/johannistrieb_3.jpeg" alt="J3"><p>'+t('help.johannistrieb')+'</p><img src="'+IMG_BASE+'messung/ersatztrieb_foto.jpeg" alt="Ersatztrieb"><img src="'+IMG_BASE+'messung/ersatztrieb_schema.jpeg" alt="Schema">');
}

function renderWinterBrowsingStep() {
  var codes = APP.codes.winterverbiss;
  var html = '<h3 class="card-title">'+t('tree.winter_browsing')+'</h3><div class="browsing-cards">';
  for (var i=0;i<codes.length;i++) {
    var c = codes[i];
    var title = APP.lang==='de'?c.de_short:c.fr_short;
    var desc = APP.lang==='de'?c.de_long:c.fr_long;
    var imgSrc = c.image_ref ? IMG_BASE+c.image_ref : null;
    html += '<div class="browsing-card '+(APP.treeFormData.winterBrowsing===c.code?'selected':'')+'" onclick="selectWinterBrowsing(\''+c.code+'\')">' +
      '<span class="code-badge" style="background:'+c.color+';'+(c.color==='#ffffff'?'color:#333;border:1px solid #ccc':'')+'">'+c.code+'</span>' +
      '<div class="card-text"><div class="title">'+title+'</div><div class="desc">'+desc+'</div></div>' +
      (imgSrc?'<img class="card-thumb" src="'+imgSrc+'" alt="'+c.code+'" onclick="event.stopPropagation(); showWinterBrowsingImages(\''+c.code+'\')">':'')+'</div>';
  }
  html += '</div>'; return html;
}

function selectWinterBrowsing(code) { APP.treeFormData.winterBrowsing=code; renderTreeForm(); }

function showWinterBrowsingImages(code) {
  var m={l:[IMG_BASE+'winterverbiss/code_l_gaemse.jpeg',IMG_BASE+'winterverbiss/code_l_schema.png',IMG_BASE+'winterverbiss/code_l_zeichnungen.jpeg'],s:[IMG_BASE+'winterverbiss/code_s_tanne.jpeg',IMG_BASE+'winterverbiss/code_s_buche.png',IMG_BASE+'winterverbiss/code_s_fichte.jpeg'],a:[IMG_BASE+'winterverbiss/code_a_1.jpeg',IMG_BASE+'winterverbiss/code_a_2.jpeg'],d:[IMG_BASE+'winterverbiss/code_d.jpeg'],o:[IMG_BASE+'winterverbiss/code_o.jpeg']};
  var imgs=m[code]; if(!imgs) return;
  showModal('<h3>'+browsingText('winterverbiss',code,true)+'</h3><div class="modal-images">'+imgs.map(function(i){return '<img src="'+i+'" alt="'+code+'">';}).join('')+'</div>');
}

function renderSummerBrowsingStep() {
  var codes = APP.codes.sommerverbiss;
  var html = '<h3 class="card-title">'+t('tree.summer_browsing')+'</h3><div class="browsing-cards">';
  for (var i=0;i<codes.length;i++) {
    var c = codes[i];
    var title = APP.lang==='de'?c.de_short:c.fr_short;
    var desc = APP.lang==='de'?c.de_long:c.fr_long;
    var imgSrc = c.image_ref?IMG_BASE+c.image_ref:null;
    html += '<div class="browsing-card '+(APP.treeFormData.summerBrowsing===c.code?'selected':'')+'" onclick="selectSummerBrowsing(\''+c.code+'\')">' +
      '<span class="code-badge" style="background:'+c.color+';'+(c.color==='#ffffff'?'color:#333;border:1px solid #ccc':'')+'">'+c.code+'</span>' +
      '<div class="card-text"><div class="title">'+title+'</div><div class="desc">'+desc+'</div></div>' +
      (imgSrc?'<img class="card-thumb" src="'+imgSrc+'" alt="'+c.code+'" onclick="event.stopPropagation(); showSummerBrowsingImages(\''+c.code+'\')">':'')+'</div>';
  }
  html += '</div>'; return html;
}

function selectSummerBrowsing(code) { APP.treeFormData.summerBrowsing=code; renderTreeForm(); }

function showSummerBrowsingImages(code) {
  var imgs=[IMG_BASE+'sommerverbiss/code_1_foto1.jpeg',IMG_BASE+'sommerverbiss/code_1_foto2.jpeg',IMG_BASE+'sommerverbiss/code_1_schema.jpeg'];
  showModal('<h3>'+browsingText('sommerverbiss',code,true)+'</h3><div class="modal-images">'+imgs.map(function(i){return '<img src="'+i+'" alt="'+code+'">';}).join('')+'</div>');
}

function renderRemarksStep() {
  if ((APP.treeFormData.species==='üNb'||APP.treeFormData.species==='üLb')&&APP.treeFormData.otherSpeciesName&&!APP.treeFormData.remarks) {
    APP.treeFormData.remarks = APP.treeFormData.otherSpeciesName;
  }
  return '<h3 class="card-title">'+t('tree.other_damage')+'</h3>' +
    '<div class="form-group"><textarea id="tf-damage" placeholder="Stammbruch, Fegen..." oninput="APP.treeFormData.otherDamage=this.value">'+(APP.treeFormData.otherDamage||'')+'</textarea>' +
    '<button class="btn btn-small btn-secondary" style="margin-top:8px" onclick="showDamageImages()">'+t('buttons.more_images')+'</button></div>' +
    '<h3 class="card-title">'+t('tree.remarks')+'</h3>' +
    '<div class="form-group"><textarea id="tf-remarks" oninput="APP.treeFormData.remarks=this.value">'+(APP.treeFormData.remarks||'')+'</textarea></div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn btn-small btn-secondary" onclick="addRemarkTag(\''+t('help.delayed')+'\')">'+t('help.delayed')+'</button></div>';
}

function addRemarkTag(tag) {
  var ta = document.getElementById('tf-remarks');
  if (ta) { ta.value = ta.value ? ta.value+', '+tag : tag; APP.treeFormData.remarks = ta.value; }
}

function showDamageImages() {
  showModal('<h3>'+t('tree.other_damage')+'</h3><div class="modal-images"><img src="'+IMG_BASE+'andere_schaeden/stammbruch_1.jpeg" alt="1"><img src="'+IMG_BASE+'andere_schaeden/stammbruch_2.jpeg" alt="2"><img src="'+IMG_BASE+'andere_schaeden/stammbruch_3.jpeg" alt="3"></div>');
}

function renderSummaryStep() {
  var d = APP.treeFormData; var isEdit = APP.editingTreeIndex!==null;
  var html = '<h3 class="card-title">'+t('tree.summary')+'</h3><table class="summary-table">' +
    '<tr><td>'+t('tree.species')+'</td><td><strong>'+d.species+'</strong> — '+speciesName(d.species)+'</td></tr>' +
    '<tr><td>'+t('tree.height_class')+'</td><td>'+d.heightClass+'</td></tr>' +
    '<tr><td>'+t('tree.distance')+'</td><td>'+d.distance+' m</td></tr>' +
    '<tr><td>'+t('tree.tree_length')+'</td><td>'+d.treeLength+' cm</td></tr>' +
    '<tr><td>'+t('tree.terminal_shoot')+'</td><td>'+d.terminalShoot+' cm</td></tr>' +
    '<tr><td>'+t('tree.winter_browsing')+'</td><td>'+d.winterBrowsing+' — '+browsingText('winterverbiss',d.winterBrowsing,true)+'</td></tr>' +
    '<tr><td>'+t('tree.summer_browsing')+'</td><td>'+d.summerBrowsing+' — '+browsingText('sommerverbiss',d.summerBrowsing,true)+'</td></tr>' +
    (d.otherDamage?'<tr><td>'+t('tree.other_damage')+'</td><td>'+d.otherDamage+'</td></tr>':'') +
    (d.remarks?'<tr><td>'+t('tree.remarks')+'</td><td>'+d.remarks+'</td></tr>':'') +
  '</table><div class="btn-group" style="margin-top:16px">' +
    '<button class="btn btn-secondary" onclick="APP.treeFormStep=0; renderTreeForm()">'+t('buttons.correct')+'</button>' +
    '<button class="btn btn-primary" onclick="saveTree()">'+(isEdit?t('buttons.update'):t('buttons.save'))+'</button></div>';
  if (isEdit) html += '<button class="btn btn-danger" style="margin-top:10px" onclick="deleteTree()">'+t('buttons.delete')+'</button>';
  return html;
}

function saveTree() {
  var d = APP.treeFormData;
  var tree = {species:d.species,heightClass:d.heightClass,distance:Number(d.distance),treeLength:Number(d.treeLength),terminalShoot:Number(d.terminalShoot),winterBrowsing:d.winterBrowsing,summerBrowsing:d.summerBrowsing,otherDamage:d.otherDamage||'',remarks:d.remarks||''};
  if (!APP.currentPlot.trees) APP.currentPlot.trees = [];
  if (APP.editingTreeIndex!==null) APP.currentPlot.trees[APP.editingTreeIndex]=tree;
  else APP.currentPlot.trees.push(tree);
  autoSave().then(function() { APP.screens.pop(); navigateTo('plot-overview'); });
}

function deleteTree() {
  if (confirm(t('confirm.delete'))) {
    APP.currentPlot.trees.splice(APP.editingTreeIndex,1);
    autoSave().then(function() { APP.screens.pop(); navigateTo('plot-overview'); });
  }
}

function updateTreeNextBtn() {
  var btn = document.getElementById('tree-next-btn');
  if (btn) btn.disabled = !canProceedTreeStep();
}

// ============================================================
// SCREEN: EXPORT
// ============================================================
function renderExportPanel() {
  var el = document.getElementById('screen-export');
  dbGetAllPlots().then(function(plots) {
    var totalTrees = 0;
    for (var i=0;i<plots.length;i++) totalTrees += (plots[i].trees||[]).length;
    if (plots.length===0) {
      el.innerHTML = '<div class="card"><h2 class="card-title">'+t('export.title')+'</h2><div class="empty-state"><div class="icon">📋</div><p>'+t('export.no_data')+'</p></div></div>';
      return;
    }
    el.innerHTML = '<div class="card"><h2 class="card-title">'+t('export.title')+'</h2>' +
      '<p style="font-size:0.85rem;color:var(--gray-dark);margin-bottom:16px">'+plots.length+' '+t('plot_list.title')+' · '+totalTrees+' 🌱</p>' +
      '<div class="form-group"><label>'+t('export.format')+'</label><div class="radio-group">' +
      '<div class="radio-option selected" id="exp-csv" onclick="selectExportFormat(\'csv\')">'+t('export.csv')+'</div>' +
      '<div class="radio-option" id="exp-json" onclick="selectExportFormat(\'json\')">JSON</div></div></div>' +
      '<div class="btn-group"><button class="btn btn-primary" onclick="doExport(\'download\')">📥 '+t('buttons.download')+'</button>' +
      '<button class="btn btn-secondary" onclick="doExport(\'share\')">📤 '+t('buttons.share')+'</button></div></div>' +
      '<div class="card" style="margin-top:16px"><button class="btn btn-danger" onclick="confirmDeleteAll()">'+t('buttons.delete_all')+'</button></div>';
    window._exportFormat = 'csv';
  });
}

function selectExportFormat(format) {
  window._exportFormat = format;
  document.getElementById('exp-csv').classList.toggle('selected',format==='csv');
  document.getElementById('exp-json').classList.toggle('selected',format==='json');
}

function doExport(method) {
  dbGetAllPlots().then(function(plots) {
    var format = window._exportFormat||'csv';
    var now = new Date().toISOString().split('T')[0];
    var content,filename,mime;
    if (format==='csv') { content=generateCSV(plots); filename='verbissinventur_'+now+'.csv'; mime='text/csv;charset=utf-8'; }
    else { content=generateJSON(plots); filename='verbissinventur_'+now+'.json'; mime='application/json'; }
    if (method==='share'&&navigator.share) {
      try {
        var file = new File([content],filename,{type:mime});
        if (navigator.canShare&&navigator.canShare({files:[file]})) { navigator.share({files:[file],title:'Verbissinventur Export'}); return; }
      } catch(e) {}
    }
    var blob = new Blob([content],{type:mime});
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href=url; a.download=filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

function generateCSV(plots) {
  var BOM='\uFEFF'; var SEP=';'; var i18=APP.i18n;
  var cols=[i18.header.canton,i18.header.transect,i18.header.plot,i18.header.date,i18.header.slope,i18.header.shading,i18.header.team,i18.header.regen_area,i18.tree.species,i18.tree.height_class,i18.tree.distance,i18.tree.tree_length,i18.tree.terminal_shoot,i18.tree.winter_browsing,i18.tree.summer_browsing,i18.tree.other_damage,i18.tree.remarks];
  var csv=BOM+cols.join(SEP)+'\n';
  for (var p=0;p<plots.length;p++) {
    var h=plots[p].header||{};
    var hv=[h.canton,h.transect,h.plot,h.date,h.slope!=null?h.slope:'',h.shading!=null?h.shading:'',h.team,h.regenArea!=null?h.regenArea:''];
    var trees=plots[p].trees||[];
    if (trees.length===0) { csv+=hv.map(esc).join(SEP)+'\n'; }
    else { for(var j=0;j<trees.length;j++) { var tr=trees[j]; var tv=[tr.species,tr.heightClass,tr.distance,tr.treeLength,tr.terminalShoot,tr.winterBrowsing,tr.summerBrowsing,tr.otherDamage||'',tr.remarks||'']; csv+=hv.concat(tv).map(esc).join(SEP)+'\n'; } }
  }
  return csv;
}

function esc(v) { var s=String(v!=null?v:''); return (s.indexOf(';')!==-1||s.indexOf('"')!==-1||s.indexOf('\n')!==-1)?'"'+s.replace(/"/g,'""')+'"':s; }

function generateJSON(plots) {
  return JSON.stringify({exported:new Date().toISOString(),plots:plots.map(function(p){return{header:{canton:p.header&&p.header.canton,transect:p.header&&p.header.transect,plot:p.header&&p.header.plot,date:p.header&&p.header.date,slope:p.header&&p.header.slope,shading:p.header&&p.header.shading,team:p.header&&p.header.team,regen_area:p.header&&p.header.regenArea},trees:(p.trees||[]).map(function(t2){return{species:t2.species,height_class:t2.heightClass,distance:t2.distance,tree_length:t2.treeLength,terminal_shoot:t2.terminalShoot,winter_browsing:t2.winterBrowsing,summer_browsing:t2.summerBrowsing,other_damage:t2.otherDamage,remarks:t2.remarks};})};})},null,2);
}

function confirmDeleteAll() {
  dbGetAllPlots().then(function(plots) {
    var totalTrees=0; for(var i=0;i<plots.length;i++) totalTrees+=(plots[i].trees||[]).length;
    showModal('<div class="confirm-dialog"><h3>'+t('confirm.delete_all_title')+'</h3>'+
      '<p>'+t('confirm.delete_all_msg').replace('{count}',plots.length).replace('{trees}',totalTrees)+'</p>'+
      '<p><strong>'+t('confirm.delete_all_confirm')+'</strong></p>'+
      '<input type="text" id="delete-confirm-input" placeholder="'+t('confirm.delete_all_keyword')+'">'+
      '<div class="btn-group"><button class="btn btn-secondary" onclick="closeModal()">'+t('buttons.cancel')+'</button>'+
      '<button class="btn btn-danger" onclick="executeDeleteAll()">'+t('buttons.confirm')+'</button></div></div>');
  });
}

function executeDeleteAll() {
  var input = document.getElementById('delete-confirm-input');
  if (input&&input.value===t('confirm.delete_all_keyword')) {
    dbDeleteAll().then(function() { closeModal(); APP.currentPlot=null; APP.currentPlotId=null; APP.screens=[]; navigateTo('plot-list'); });
  }
}

// ============================================================
// SCREEN: HELP
// ============================================================
function renderHelpPage() {
  var el = document.getElementById('screen-help');
  el.innerHTML = '<div class="card"><h2 class="card-title">'+t('about.title')+'</h2>' +
    '<div class="help-section"><p>'+t('about.methodology')+'</p></div>' +
    '<div class="help-section"><h3>'+t('about.film')+'</h3><p><a href="https://www.youtube.com/watch?v=verjungungsinventur" target="_blank" style="color:var(--blue)">YouTube: WSL Verjüngungsinventur Film 2020</a></p></div>' +
    '<div class="help-section"><h3>'+t('about.version')+'</h3><p>1.0.0</p></div></div>';
}

// ============================================================
// MODAL
// ============================================================
function showModal(html) {
  var overlay = document.getElementById('modal-overlay');
  var content = document.getElementById('modal-content');
  content.innerHTML = '<button class="modal-close" onclick="closeModal()">✕</button>'+html;
  overlay.classList.remove('hidden');
}

function showImageModal(src, label) {
  showModal('<img src="'+src+'" alt="'+label+'" style="width:100%;border-radius:8px"><p style="text-align:center;margin-top:8px;font-weight:600">'+label+'</p>');
}

function closeModal() {
  var overlay = document.getElementById('modal-overlay');
  if (overlay) overlay.classList.add('hidden');
}
