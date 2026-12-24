// Shared drawings, feelings and stories for «Πώς νιώθει ο σκαντζόχοιρος;».
// The game page and the printables both use them, so they match on screen and on paper.
// Everything is drawn in code (no image files), so it works offline.
(function () {
  const INK = '#2b2a26';

  // The feelings. Words are what the parent says; body and help are prompts for the parent.
  const FEELINGS = {
    joy: { word: 'χαρά', name: 'Χαρά', adj: 'χαρούμενος',
      body: 'Η χαρά συχνά ζεσταίνει το στήθος και κάνει τα πόδια να θέλουν να χοροπηδήσουν.' },
    sad: { word: 'λύπη', name: 'Λύπη', adj: 'λυπημένος',
      body: 'Η λύπη κάνει το σώμα βαρύ, και μερικές φορές τα μάτια τσούζουν.' },
    anger: { word: 'θυμό', name: 'Θυμός', adj: 'θυμωμένος',
      body: 'Ο θυμός ζεσταίνει το πρόσωπο και σφίγγει τις γροθιές και τα δόντια.' },
    fear: { word: 'φόβο', name: 'Φόβος', adj: 'φοβισμένος',
      body: 'Ο φόβος κάνει την καρδιά να χτυπά γρήγορα και την κοιλιά να σφίγγεται.' },
    surprise: { word: 'έκπληξη', name: 'Έκπληξη', adj: 'έκπληκτος',
      body: 'Η έκπληξη ανοίγει διάπλατα τα μάτια και το στόμα, και κόβει για λίγο την ανάσα.' },
    calm: { word: 'ηρεμία', name: 'Ηρεμία', adj: 'ήρεμος',
      body: 'Η ηρεμία κάνει την ανάσα αργή και τους ώμους μαλακούς.' },
  };

  // Spines: a soft star around the face.
  function spines() {
    const pts = [], n = 26, cx = 100, cy = 108;
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n - Math.PI / 2;
      const r = i % 2 ? 76 : 94;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * 0.92 * Math.sin(a)).toFixed(1));
    }
    return `<polygon points="${pts.join(' ')}" fill="#8a6a4f" stroke="#6b4f39" stroke-width="4" stroke-linejoin="round"/>`;
  }

  const eyesDot = `<circle cx="78" cy="112" r="6.5" fill="${INK}"/><circle cx="122" cy="112" r="6.5" fill="${INK}"/>`;
  const eyesWide = `<circle cx="78" cy="110" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="78" cy="111" r="5" fill="${INK}"/>
    <circle cx="122" cy="110" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="122" cy="111" r="5" fill="${INK}"/>`;
  const line = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w || 5}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cheeks = `<circle cx="62" cy="134" r="9" fill="#e9a08c" opacity="0.65"/><circle cx="138" cy="134" r="9" fill="#e9a08c" opacity="0.65"/>`;

  const PARTS = {
    neutral: eyesDot + line('M88 156 L112 156'),
    joy: cheeks + line('M69 114 Q78 102 87 114') + line('M113 114 Q122 102 131 114') + line('M78 150 Q100 174 122 150'),
    sad: eyesDot + line('M66 98 L88 91', 4.5) + line('M112 91 L134 98', 4.5) + line('M82 166 Q100 150 118 166')
      + '<path d="M70 124 Q66 132 70 136 Q74 132 70 124 Z" fill="#7fb3d5" stroke="#5a8fb3" stroke-width="2"/>',
    anger: eyesDot + line('M66 94 L90 104', 5.5) + line('M110 104 L134 94', 5.5) + line('M84 162 Q100 154 116 162')
      + '<circle cx="62" cy="134" r="9" fill="#d9826b" opacity="0.55"/><circle cx="138" cy="134" r="9" fill="#d9826b" opacity="0.55"/>',
    fear: eyesWide + line('M66 92 Q76 84 88 90', 4.5) + line('M112 90 Q124 84 134 92', 4.5)
      + `<ellipse cx="100" cy="160" rx="7" ry="9" fill="${INK}"/>`,
    surprise: eyesWide + line('M66 88 Q77 78 88 86', 4.5) + line('M112 86 Q123 78 134 88', 4.5)
      + `<ellipse cx="100" cy="161" rx="11" ry="13" fill="${INK}"/>`,
    calm: line('M70 112 Q78 118 86 112') + line('M114 112 Q122 118 130 112') + line('M88 154 Q100 162 112 154')
      + '<circle cx="62" cy="134" r="8" fill="#e9a08c" opacity="0.4"/><circle cx="138" cy="134" r="8" fill="#e9a08c" opacity="0.4"/>',
  };

  // One hedgehog face, front view, as SVG markup (viewBox 0 0 200 200).
  function face(id) {
    return spines()
      + '<circle cx="50" cy="70" r="13" fill="#c9a679" stroke="#6b4f39" stroke-width="3"/>'
      + '<circle cx="150" cy="70" r="13" fill="#c9a679" stroke="#6b4f39" stroke-width="3"/>'
      + '<ellipse cx="100" cy="128" rx="60" ry="54" fill="#e3c9a8"/>'
      + `<ellipse cx="100" cy="138" rx="9" ry="7" fill="${INK}"/>`
      + (PARTS[id] || PARTS.neutral);
  }

  // Hedgehog (same as «Σταμάτα και Πάμε») and one drawing per story, as SVG symbols.
  const DEFS = `    <symbol id="hog" viewBox="0 0 200 160">
      <path d="M30 120 C24 70 70 36 118 42 C150 46 170 74 172 104 L150 124 Z" fill="#8a6a4f"/>
      <path d="M46 70 L36 56 M62 56 L56 40 M82 48 L80 30 M102 44 L104 26 M122 46 L128 30 M140 54 L150 40 M40 92 L24 86 M156 70 L168 60" stroke="#6b4f39" stroke-width="7" stroke-linecap="round"/>
      <path d="M120 82 C150 78 176 96 186 112 C176 124 150 128 128 124 Z" fill="#e3c9a8"/>
      <circle cx="186" cy="112" r="6" fill="#2b2a26"/>
      <circle cx="152" cy="98" r="5" fill="#2b2a26"/>
      <path d="M60 124 L60 138 M88 126 L88 140 M118 126 L118 140 M140 124 L140 136" stroke="#6b4f39" stroke-width="8" stroke-linecap="round"/>
    </symbol>
    <symbol id="hogsleep" viewBox="0 0 200 160">
      <path d="M36 128 C30 80 64 52 100 52 C136 52 170 80 164 128 Z" fill="#8a6a4f"/>
      <path d="M52 86 L42 72 M70 68 L64 52 M92 60 L90 42 M112 60 L116 42 M132 68 L140 52 M150 86 L162 74" stroke="#6b4f39" stroke-width="7" stroke-linecap="round"/>
      <path d="M78 128 C82 112 118 112 122 128 Z" fill="#e3c9a8"/>
      <path d="M90 120 q5 4 10 0" stroke="#2b2a26" stroke-width="3" fill="none" stroke-linecap="round"/>
    </symbol>
    <symbol id="p-apple" viewBox="0 0 160 160">
      <g transform="translate(10 16) scale(0.7)">
        <path d="M100 58 C70 38 30 50 30 100 C30 150 66 182 100 170 C134 182 170 150 170 100 C170 50 130 38 100 58 Z" fill="#c8664d" stroke="#b5523b" stroke-width="6"/>
        <path d="M100 58 C100 44 104 32 112 22" stroke="#6b4a2f" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M108 36 C124 22 144 24 150 32 C138 44 120 46 108 36 Z" fill="#5b9a68"/>
        <ellipse cx="68" cy="96" rx="10" ry="18" fill="#e9a08c" opacity="0.7"/>
      </g>
    </symbol>
    <symbol id="p-leaf" viewBox="0 0 160 160">
      <path d="M10 60 Q40 50 60 62 M6 92 Q34 82 56 94" stroke="#b9b29f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g transform="translate(110 70) rotate(40)">
        <path d="M0 -44 C28 -24 36 10 0 46 C-36 10 -28 -24 0 -44 Z" fill="#e4b425" stroke="#b88f14" stroke-width="4"/>
        <path d="M0 -32 L0 40" stroke="#b88f14" stroke-width="3.5" stroke-linecap="round"/>
      </g>
    </symbol>
    <symbol id="p-tower" viewBox="0 0 160 160">
      <g fill="#5b9a68" stroke="#3f7d4e" stroke-width="3">
        <ellipse cx="40" cy="138" rx="22" ry="9" transform="rotate(-12 40 138)"/>
        <ellipse cx="86" cy="142" rx="22" ry="9" transform="rotate(10 86 142)"/>
        <ellipse cx="126" cy="134" rx="20" ry="8" transform="rotate(-25 126 134)"/>
        <ellipse cx="64" cy="122" rx="20" ry="8" transform="rotate(30 64 122)"/>
        <ellipse cx="108" cy="112" rx="18" ry="7" transform="rotate(-50 108 112)"/>
      </g>
      <path d="M100 40 l10 -14 M120 52 l16 -6 M80 46 l-6 -16" stroke="#b9b29f" stroke-width="5" stroke-linecap="round"/>
    </symbol>
    <symbol id="p-storm" viewBox="0 0 160 160">
      <rect x="0" y="0" width="160" height="160" rx="20" fill="#3a4152"/>
      <circle cx="128" cy="30" r="2.5" fill="#d8d4c4"/><circle cx="24" cy="120" r="2" fill="#d8d4c4"/>
      <path d="M36 82 C20 82 18 58 38 56 C40 36 70 32 78 48 C88 36 116 40 116 62 C134 62 136 82 120 82 Z" fill="#9aa1ad"/>
      <path d="M82 84 L66 114 L82 114 L72 142 L104 104 L86 104 L98 84 Z" fill="#e4b425" stroke="#b88f14" stroke-width="3" stroke-linejoin="round"/>
    </symbol>
    <symbol id="p-friend" viewBox="0 0 160 160">
      <g transform="translate(160 18) scale(-0.8 0.8)"><use href="#hog" width="200" height="160"/></g>
      <path d="M40 30 c-6 -10 -20 -4 -14 6 l14 12 l14 -12 c6 -10 -8 -16 -14 -6 Z" fill="#d9826b"/>
    </symbol>
    <symbol id="p-away" viewBox="0 0 160 160">
      <g transform="translate(14 40) scale(0.6)"><use href="#hog" width="200" height="160"/></g>
      <g transform="translate(46 70) scale(0.55)"><use href="#hog" width="200" height="160"/></g>
    </symbol>
    <symbol id="p-box" viewBox="0 0 160 160">
      <circle cx="84" cy="62" r="26" fill="#6faa5b" stroke="#4f8a3e" stroke-width="3"/>
      <circle cx="72" cy="42" r="9" fill="#fff" stroke="#4f8a3e" stroke-width="3"/><circle cx="72" cy="43" r="4" fill="#2b2a26"/>
      <circle cx="96" cy="42" r="9" fill="#fff" stroke="#4f8a3e" stroke-width="3"/><circle cx="96" cy="43" r="4" fill="#2b2a26"/>
      <path d="M72 70 q12 8 24 0" stroke="#2b2a26" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M30 86 L138 86 L132 148 L36 148 Z" fill="#c9a679" stroke="#8a6a4f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M30 86 L12 66 M138 86 L156 66" stroke="#8a6a4f" stroke-width="5" stroke-linecap="round"/>
      <path d="M84 86 L84 148" stroke="#d9826b" stroke-width="8"/>
    </symbol>
    <symbol id="p-swing" viewBox="0 0 160 160">
      <path d="M20 150 L44 14 L116 14 L140 150" fill="none" stroke="#8a6a4f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M66 16 L66 104 M94 16 L94 104" stroke="#6b675d" stroke-width="3"/>
      <rect x="56" y="102" width="48" height="10" rx="4" fill="#c8664d"/>
      <g transform="translate(96 92) scale(0.32)"><use href="#hog" width="200" height="160"/></g>
    </symbol>
    <symbol id="p-nest" viewBox="0 0 160 160">
      <circle cx="122" cy="34" r="16" fill="#e4b425" opacity="0.6"/>
      <path d="M8 136 Q80 100 152 136 Q80 160 8 136 Z" fill="#c9a679" stroke="#8a6a4f" stroke-width="3"/>
      <g fill="#e4b425" stroke="#b88f14" stroke-width="2"><ellipse cx="40" cy="130" rx="14" ry="5" transform="rotate(-20 40 130)"/><ellipse cx="118" cy="128" rx="14" ry="5" transform="rotate(25 118 128)"/></g>
      <g fill="#c8664d" stroke="#b5523b" stroke-width="2"><ellipse cx="80" cy="140" rx="14" ry="5"/></g>
    </symbol>
  `;
  // Add the symbols to the page once, right where this script is loaded.
  document.write('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + DEFS + '</defs></svg>');

  // Short stories. "feel" is what most people would expect, used only to pick
  // stories that fit the chosen set and to model an answer when unsure.
  // The child's answer is never marked right or wrong.
  const STORIES = [
    { feel: 'joy', prop: 'p-apple', alt: 'Ο σκαντζόχοιρος και ένα μεγάλο μήλο',
      text: 'Ο σκαντζόχοιρος έψαχνε όλο το πρωί κάτι να φάει. Ξαφνικά βρήκε ένα μεγάλο, γλυκό μήλο!',
      help: 'Για ιδέα: με ποιον θα μπορούσε να το μοιραστεί;' },
    { feel: 'joy', prop: 'p-friend', alt: 'Ο σκαντζόχοιρος και ο φίλος του',
      text: 'Ήρθε να τον δει ο καλύτερός του φίλος, που είχε πολύ καιρό να τον δει.',
      help: 'Για ιδέα: τι θα μπορούσαν να παίξουν μαζί;' },
    { feel: 'sad', prop: 'p-leaf', alt: 'Ο αέρας παίρνει ένα κίτρινο φύλλο',
      text: 'Ο σκαντζόχοιρος είχε ένα αγαπημένο κίτρινο φύλλο. Φύσηξε αέρας και το πήρε μακριά.',
      help: 'Για ιδέα: μια αγκαλιά; Να ψάξουν μαζί ένα καινούργιο φύλλο;' },
    { feel: 'sad', prop: 'p-away', alt: 'Δύο σκαντζόχοιροι γυρίζουν την πλάτη',
      text: 'Ο σκαντζόχοιρος ρώτησε τα άλλα ζωάκια αν μπορεί να παίξει μαζί τους. Του είπαν «όχι τώρα».',
      help: 'Για ιδέα: να ρωτήσει ξανά αργότερα; Να βρει κάποιον άλλο να παίξει;' },
    { feel: 'anger', prop: 'p-tower', alt: 'Ένας πύργος από φύλλα γκρεμίστηκε',
      text: 'Ο σκαντζόχοιρος έφτιαχνε έναν ψηλό πύργο από φύλλα. Πέρασε ο λαγός τρέχοντας και τον γκρέμισε.',
      help: 'Για ιδέα: τρεις βαθιές ανάσες; Να πει στον λαγό «Δεν μου άρεσε αυτό»;' },
    { feel: 'anger', prop: 'p-swing', alt: 'Μια κούνια',
      text: 'Ο σκαντζόχοιρος περίμενε πολλή ώρα για την κούνια. Όταν ήρθε η σειρά του, ένας άλλος μπήκε μπροστά.',
      help: 'Για ιδέα: να πει «Είναι η σειρά μου»; Να ζητήσει βοήθεια από έναν μεγάλο;' },
    { feel: 'fear', prop: 'p-storm', alt: 'Σύννεφο με κεραυνό τη νύχτα',
      text: 'Ήταν νύχτα και ο σκαντζόχοιρος ήταν μόνος στη φωλιά του. Ξαφνικά ακούστηκε ένα δυνατό μπουμπουνητό.',
      help: 'Για ιδέα: να πάει κοντά σε κάποιον που αγαπά; Να κρατήσει κάτι μαλακό;' },
    { feel: 'surprise', prop: 'p-box', alt: 'Ένα βατραχάκι πετάγεται από κουτί',
      text: 'Ο σκαντζόχοιρος άνοιξε ένα κουτί. Από μέσα πήδηξε ένα μικρό βατραχάκι!',
      help: 'Για ιδέα: τι θα έλεγε στο βατραχάκι;' },
    { feel: 'calm', prop: 'p-nest', sleep: true, alt: 'Ο σκαντζόχοιρος ξαπλωμένος στη φωλιά του',
      text: 'Μετά από μια μεγάλη μέρα, ο σκαντζόχοιρος ξάπλωσε στη ζεστή φωλιά του από φύλλα.',
      help: 'Για ιδέα: τι άλλο τον βοηθά να ξεκουραστεί;' },
  ];

  window.TabloFaces = { FEELINGS, STORIES, face };
})();
