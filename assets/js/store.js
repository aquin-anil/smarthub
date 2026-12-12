
/*
 * HubSmart data store.
 * Updated defaults: 10 projects.
 * Admin edits are saved to localStorage and override defaults.
 */
(function () {
  'use strict';

  var KEY = 'hubsmart.projects.v1';
  var APPS_KEY = 'hubsmart.apps.v1';

  /* ===== PASTE AREA: replace from here to the line "// ===== END PASTE AREA" with Copy as code ===== */
  var APP_DEFAULTS = [];

  var DEFAULTS = [
    {
      id: 'p01',
      name: 'Aquin Anil — Profile',
      category: 'Portfolio',
      description: 'My personal profile, portfolio, skills, projects, and information.',
      url: 'https://v0-aquin.vercel.app',
      featured: true,
      previewType: 'portfolio'
    },
    {
      id: 'p02',
      name: 'Vortex SMP',
      category: 'Minecraft',
      description: 'Minecraft SMP project and server community website.',
      url: 'https://v0-vortex-smp.vercel.app',
      featured: false,
      previewType: 'vortex-smp'
    },
    {
      id: 'p04',
      name: 'YUGAM SMP',
      category: 'Minecraft',
      description: 'Minecraft survival/anarchy server project and community.',
      url: 'https://yugam-s2.lovable.app',
      featured: false,
      previewType: 'yugam-smp'
    },
    {
      id: 'p05',
      name: 'AI Chat',
      category: 'AI',
      description: 'An AI-powered chat application.',
      url: 'https://v0-velroaai.vercel.app',
      featured: true,
      previewType: 'ai-chat'
    },
    {
      id: 'p06',
      name: 'Discord Bot Generator',
      category: 'Developer Tool',
      description: 'A web application for creating and generating Discord bots.',
      url: 'https://dcbotgen.vercel.app',
      featured: false,
      previewType: 'bot-gen'
    },
    {
      id: 'p07',
      name: 'VeloraClouds',
      category: 'Cloud',
      description: 'VeloraClouds — cloud-focused services and tools.',
      url: 'https://veloraclouds.vercel.app',
      featured: true,
      previewType: 'cloud'
    },
    {
      id: 'p09',
      name: 'PDFLuxe',
      category: 'PDF Tool',
      description: 'PDFLuxe — online PDF tools and document utilities.',
      url: 'https://pdfluxe.vercel.app',
      featured: false,
      previewType: 'pdf'
    },
    {
      id: 'p10',
      name: 'StudyCircle',
      category: 'Learning',
      description: 'StudyCircle — a platform for collaborative learning and study resources.',
      url: 'https://v0-studycricle.vercel.app',
      featured: false,
      previewType: 'study-circle'
    },
    {
      id: 'pmxbxy0gt',
      name: 'python study',
      category: 'Learning',
      description: 'Learn Python programming from basics to advanced concepts through simple lessons, practical examples, and hands-on coding exercises.',
      url: 'https://pythonstduys2.vercel.app',
      featured: false,
      previewType: 'bot-gen'
    },
    {
      id: 'pmxby0gmb',
      name: 'Full Stack Development',
      category: 'Learning',
      description: 'Learn frontend and backend development, including HTML, CSS, JavaScript, React, Node.js, databases, and real-world projects to become a full-stack developer',
      url: 'https://full-stackk.vercel.app',
      featured: false,
      previewType: 'python-master'
    }
  ];

  // ===== END PASTE AREA

  var MOTIFS = [
    ['portfolio', 'Monogram'],
    ['vortex-smp', 'Voxel stack'],
    ['smm-store', 'Growth chart'],
    ['yugam-smp', 'Radar'],
    ['ai-chat', 'Conversation'],
    ['bot-gen', 'Command line'],
    ['cloud', 'Cloud'],
    ['python-master', 'Code brackets'],
    ['pdf', 'Document'],
    ['study-circle', 'Overlap'],
    ['generic', 'Dot grid']
  ];

  function safeUrl(u) {
    try {
      var p = new URL(String(u).trim());
      return /^https?:$/.test(p.protocol)
        ? p.href.replace(/\/$/, '')
        : '';
    } catch (e) {
      return '';
    }
  }

  function clean(p, i) {
    if (!p || typeof p !== 'object') return null;

    var url = safeUrl(p.url);
    var name = String(p.name || '').trim();

    if (!name || !url) return null;

    var motif = MOTIFS.some(function (m) {
      return m[0] === p.previewType;
    }) ? p.previewType : 'generic';

    return {
      id: String(p.id || ('p' + Date.now().toString(36) + i)),
      name: name.slice(0, 80),
      category: String(p.category || 'Other').trim().slice(0, 32) || 'Other',
      description: String(p.description || '').trim().slice(0, 240),
      url: url,
      featured: !!p.featured,
      previewType: motif,
      updatedAt: Number(p.updatedAt) || 0
    };
  }

  function normalize(list) {
    if (!Array.isArray(list)) return null;

    var out = list.map(clean).filter(Boolean);

    return out.length ? out : null;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);

      if (raw) {
        var parsed = normalize(JSON.parse(raw));

        if (parsed) return parsed;
      }
    } catch (e) {
      // Private mode or invalid JSON: use defaults.
    }

    return normalize(DEFAULTS);
  }

  function save(list) {
    var n = normalize(list);

    if (!n) {
      throw new Error('Nothing valid to save');
    }

    localStorage.setItem(KEY, JSON.stringify(n));

    return n;
  }

  function reset() {
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(APPS_KEY);
    } catch (e) {
      // Ignore storage errors.
    }

    return normalize(DEFAULTS);
  }

  function isCustomised() {
    try {
      return !!(localStorage.getItem(KEY) || localStorage.getItem(APPS_KEY));
    } catch (e) {
      return false;
    }
  }


  /* ---------- Android apps ---------- */
  function cleanApp(a, i) {
    if (!a || typeof a !== 'object') return null;
    var url = safeUrl(a.url), name = String(a.name || '').trim();
    if (!name || !url) return null;
    return {
      id: String(a.id || ('a' + Date.now().toString(36) + i)),
      name: name.slice(0, 80),
      description: String(a.description || '').trim().slice(0, 240),
      version: String(a.version || '').trim().slice(0, 24),
      size: String(a.size || '').trim().slice(0, 24),
      url: url,
      updatedAt: Number(a.updatedAt) || 0
    };
  }
  function normalizeApps(list) {
    return Array.isArray(list) ? list.map(cleanApp).filter(Boolean) : null;
  }
  function loadApps() {
    try {
      var raw = localStorage.getItem(APPS_KEY);
      if (raw) { var p = normalizeApps(JSON.parse(raw)); if (p) return p; }
    } catch (e) { /* use defaults */ }
    return normalizeApps(APP_DEFAULTS) || [];
  }
  function saveApps(list) {
    var n = normalizeApps(list);
    if (!n) throw new Error('Nothing valid to save');
    localStorage.setItem(APPS_KEY, JSON.stringify(n));
    return n;
  }
  function appButton(url) {
    return /(^|\.)play\.google\.com$/.test(host(url)) ? 'Get on Google Play' : 'Download APK';
  }

  function host(url) {
    try {
      return new URL(url).hostname;
    } catch (e) {
      return String(url).replace(/^https?:\/\//, '');
    }
  }

  function rootDomain(url) {
    var h = host(url).split('.');

    return h.length > 2
      ? h.slice(-2).join('.')
      : h.join('.');
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  window.HubStore = {
    KEY: KEY,
    DEFAULTS: DEFAULTS,
    MOTIFS: MOTIFS,
    load: load,
    loadApps: loadApps,
    saveApps: saveApps,
    normalizeApps: normalizeApps,
    appButton: appButton,
    save: save,
    reset: reset,
    isCustomised: isCustomised,
    normalize: normalize,
    safeUrl: safeUrl,
    host: host,
    rootDomain: rootDomain,
    esc: esc,
    pad: pad
  };

})();
