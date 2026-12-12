/*
 * Plates: original abstract line-illustrations, one per project motif.
 * Colours come from CSS classes (see tokens.css) so they re-theme on any surface.
 */
(function () {
  'use strict';

  function cube(x, y, s, hot) {
    var top = [x, y, x + s, y + s / 2, x, y + s, x - s, y + s / 2].join(' ');
    var left = [x - s, y + s / 2, x, y + s, x, y + 2 * s, x - s, y + 1.5 * s].join(' ');
    var right = [x + s, y + s / 2, x, y + s, x, y + 2 * s, x + s, y + 1.5 * s].join(' ');
    return '<polygon class="' + (hot ? 'a' : 's') + ' k" points="' + top + '"/>' +
      '<polygon class="s2 k" points="' + left + '"/>' +
      '<polygon class="s k" points="' + right + '"/>';
  }

  var M = {
    'portfolio': function () {
      var ticks = '';
      for (var i = 0; i < 36; i++) {
        var a = i * Math.PI / 18, r1 = 112, r2 = i % 3 === 0 ? 122 : 117;
        ticks += '<line class="k" x1="' + (200 + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (150 + r1 * Math.sin(a)).toFixed(1) +
          '" x2="' + (200 + r2 * Math.cos(a)).toFixed(1) + '" y2="' + (150 + r2 * Math.sin(a)).toFixed(1) + '"/>';
      }
      return ticks +
        '<circle class="k" cx="200" cy="150" r="92"/>' +
        '<circle class="k dash" cx="200" cy="150" r="72"/>' +
        '<circle class="a" cx="292" cy="150" r="8"/>' +
        '<text class="serif ki" x="200" y="180" text-anchor="middle" font-size="86" font-style="italic">Aa</text>';
    },
    'vortex-smp': function () {
      return '<ellipse class="s2" cx="200" cy="248" rx="96" ry="18" opacity=".6"/>' +
        cube(200, 110, 40, false) + cube(160, 130, 40, false) + cube(240, 130, 40, false) + cube(200, 150, 40, false) +
        cube(200, 70, 40, true);
    },
    'smm-store': function () {
      var h = [40, 62, 54, 90, 118, 168], out = '<line class="k" x1="50" y1="240" x2="350" y2="240"/>';
      for (var i = 0; i < 6; i++) {
        var x = 62 + i * 48;
        out += '<rect class="' + (i === 5 ? 'a' : 's') + ' k" x="' + x + '" y="' + (240 - h[i]) + '" width="30" height="' + h[i] + '"/>';
      }
      return out + '<polyline class="k thick" points="77,176 125,160 173,172 221,128 269,100 317,56"/>' +
        '<circle class="bg k thick" cx="317" cy="56" r="7"/>' +
        '<text class="mono ki" x="50" y="274" font-size="11">+248% / 30d</text>';
    },
    'yugam-smp': function () {
      return '<circle class="k" cx="200" cy="150" r="104"/><circle class="k" cx="200" cy="150" r="70"/><circle class="k dash" cx="200" cy="150" r="36"/>' +
        '<line class="k" x1="86" y1="150" x2="314" y2="150"/><line class="k" x1="200" y1="36" x2="200" y2="264"/>' +
        '<path class="a" opacity=".35" d="M200 150 L200 46 A104 104 0 0 1 274 76 Z"/>' +
        '<line class="as" x1="200" y1="150" x2="274" y2="76"/>' +
        '<circle class="a" cx="244" cy="106" r="5"/><circle class="kf" cx="142" cy="190" r="4"/><circle class="kf" cx="256" cy="204" r="4"/>' +
        '<text class="mono ki" x="206" y="30" font-size="10">N</text><text class="mono ki" x="330" y="168" font-size="10">[0,0]</text>';
    },
    'ai-chat': function () {
      return '<rect class="k" x="48" y="52" width="210" height="54" rx="14"/>' +
        '<line class="k thick" x1="68" y1="72" x2="200" y2="72"/><line class="k" x1="68" y1="90" x2="160" y2="90"/>' +
        '<rect class="a" x="128" y="128" width="224" height="86" rx="14"/>' +
        '<line class="k thick" x1="148" y1="150" x2="330" y2="150"/><line class="k thick" x1="148" y1="170" x2="300" y2="170"/><line class="k thick" x1="148" y1="190" x2="236" y2="190"/>' +
        '<circle class="kf" cx="66" cy="246" r="5"/><circle class="kf" cx="86" cy="246" r="5" opacity=".6"/><circle class="kf" cx="106" cy="246" r="5" opacity=".3"/>';
    },
    'bot-gen': function () {
      return '<rect class="bg k" x="44" y="46" width="312" height="208" rx="6"/><line class="k" x1="44" y1="76" x2="356" y2="76"/>' +
        '<circle class="kf" cx="62" cy="61" r="4"/><circle class="k" cx="78" cy="61" r="4"/><circle class="k" cx="94" cy="61" r="4"/>' +
        '<text class="mono ki" x="64" y="112" font-size="15"><tspan class="acc">/</tspan>moderation</text>' +
        '<text class="mono ki" x="64" y="142" font-size="15"><tspan class="acc">/</tspan>welcome set</text>' +
        '<text class="mono ki" x="64" y="172" font-size="15"><tspan class="acc">/</tspan>ticket panel</text>' +
        '<text class="mono ki" x="64" y="214" font-size="15">&gt; generate</text><rect class="a" x="170" y="201" width="9" height="17"/>';
    },
    'cloud': function () {
      return '<path class="s k" d="M112 188 H292 A40 40 0 0 0 292 108 A62 62 0 0 0 176 92 A50 50 0 0 0 112 188 Z"/>' +
        '<line class="k dash" x1="160" y1="188" x2="160" y2="232"/><line class="k dash" x1="200" y1="188" x2="200" y2="232"/><line class="k dash" x1="240" y1="188" x2="240" y2="232"/>' +
        '<rect class="bg k" x="140" y="232" width="40" height="24" rx="2"/><rect class="a k" x="180" y="232" width="40" height="24" rx="2"/><rect class="bg k" x="220" y="232" width="40" height="24" rx="2"/>';
    },
    'python-master': function () {
      return '<polyline class="k thick" points="168,86 108,150 168,214"/><polyline class="k thick" points="232,86 292,150 232,214"/>' +
        '<line class="as thick" x1="214" y1="70" x2="186" y2="230"/>' +
        '<line class="k" x1="60" y1="262" x2="340" y2="262"/><rect class="a" x="60" y="256" width="64" height="12"/>';
    },
    'pdf': function () {
      return '<rect class="s2 k" x="154" y="44" width="150" height="206" rx="3"/>' +
        '<path class="bg k" d="M126 62 H230 L262 94 V266 H126 Z"/><path class="s k" d="M230 62 V94 H262"/>' +
        '<line class="k" x1="146" y1="124" x2="240" y2="124"/><line class="k" x1="146" y1="144" x2="242" y2="144"/><line class="k" x1="146" y1="164" x2="214" y2="164"/>' +
        '<rect class="a" x="146" y="204" width="56" height="30"/><text class="mono ki" x="174" y="224" text-anchor="middle" font-size="13" font-weight="600">PDF</text>';
    },
    'study-circle': function () {
      return '<circle class="k" cx="166" cy="128" r="70"/><circle class="k" cx="234" cy="128" r="70"/><circle class="k" cx="200" cy="188" r="70"/>' +
        '<circle class="a" cx="200" cy="148" r="22" opacity=".9"/>';
    },
    'generic': function () {
      var out = '';
      for (var r = 0; r < 5; r++) for (var c = 0; c < 8; c++) {
        var hot = (r === 2 && c === 4);
        out += '<circle class="' + (hot ? 'a' : 'kf') + '" cx="' + (64 + c * 38) + '" cy="' + (60 + r * 46) + '" r="' + (hot ? 9 : 3) + '"/>';
      }
      return out;
    }
  };

  function svg(type, label) {
    var draw = M[type] || M.generic;
    return '<svg class="plate-svg" viewBox="0 0 400 300" role="img" aria-label="' + (label ? String(label).replace(/"/g, '') : 'Project illustration') + '">' + draw() + '</svg>';
  }

  window.HubPlates = { svg: svg };
})();
