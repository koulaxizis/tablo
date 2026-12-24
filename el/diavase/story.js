// The story of «Διάβασε μαζί μου», shared by the game and the printable mini-book.
// Each page has the text the parent reads, a picture, and questions for three
// levels of talking: "point" (no words yet), "words" (a few words), "talk" (sentences).
(function () {
  const C = { ink: '#2b2a26', body: '#8a6a4f', spine: '#6b4f39', face: '#e3c9a8', leaf: '#5b9a68', leafEdge: '#3f7d4e',
              apple: '#c8664d', appleEdge: '#b5523b', trunk: '#8a6a4f', crown: '#7fb08a', ground: '#d9cfb4', sun: '#e4b425' };

  // Pieces of the pictures. Every shape that should stay dark in the colouring version has class "k".
  const hog = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-70 40 C-76 -10 -30 -44 18 -38 C50 -34 70 -6 72 24 L50 44 Z" fill="${C.body}" stroke="${C.spine}" stroke-width="3"/>
      <path d="M-54 -10 L-64 -24 M-38 -24 L-44 -40 M-18 -32 L-20 -50 M2 -36 L4 -54 M22 -34 L28 -50 M40 -26 L50 -40 M-60 12 L-76 6 M56 -10 L68 -20" stroke="${C.spine}" stroke-width="6" stroke-linecap="round"/>
      <path d="M20 2 C50 -2 76 16 86 32 C76 44 50 48 28 44 Z" fill="${C.face}" stroke="${C.spine}" stroke-width="3"/>
      <circle class="k" cx="86" cy="32" r="6" fill="${C.ink}"/>
      <circle class="k" cx="52" cy="18" r="5" fill="${C.ink}"/>
      <path d="M-40 44 L-40 58 M-12 46 L-12 60 M18 46 L18 60 M40 44 L40 56" stroke="${C.spine}" stroke-width="8" stroke-linecap="round"/>
    </g>`;
  const hogSleep = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-64 38 C-70 -10 -36 -38 0 -38 C36 -38 70 -10 64 38 Z" fill="${C.body}" stroke="${C.spine}" stroke-width="3"/>
      <path d="M-48 -4 L-58 -18 M-30 -22 L-36 -38 M-8 -30 L-10 -48 M12 -30 L16 -48 M32 -22 L40 -38 M50 -4 L62 -16" stroke="${C.spine}" stroke-width="6" stroke-linecap="round"/>
      <path d="M-22 38 C-18 22 18 22 22 38 Z" fill="${C.face}" stroke="${C.spine}" stroke-width="3"/>
      <path class="k" d="M-10 30 q5 4 10 0" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`;
  const apple = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -42 C-30 -62 -70 -50 -70 0 C-70 50 -34 82 0 70 C34 82 70 50 70 0 C70 -50 30 -62 0 -42 Z" fill="${C.apple}" stroke="${C.appleEdge}" stroke-width="6"/>
      <path class="k" d="M0 -42 C0 -56 4 -68 12 -78" stroke="#6b4a2f" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M8 -64 C24 -78 44 -76 50 -68 C38 -56 20 -54 8 -64 Z" fill="${C.leaf}" stroke="${C.leafEdge}" stroke-width="3"/>
    </g>`;
  const leaf = (x, y, s, r) => `
    <g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${s})">
      <path d="M0 -82 C50 -50 68 10 0 82 C-68 10 -50 -50 0 -82 Z" fill="${C.leaf}" stroke="${C.leafEdge}" stroke-width="6"/>
      <path d="M0 -60 L0 70 M0 -20 L28 -38 M0 10 L32 -8 M0 -20 L-28 -38 M0 10 L-32 -8" stroke="#2f6a3e" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  const tree = (x) => `
    <path d="M${x - 14} 196 L${x - 10} 96 L${x + 10} 96 L${x + 14} 196 Z" fill="${C.trunk}" stroke="${C.spine}" stroke-width="3"/>
    <circle cx="${x - 40}" cy="80" r="44" fill="${C.crown}" stroke="${C.leafEdge}" stroke-width="3"/>
    <circle cx="${x + 40}" cy="80" r="44" fill="${C.crown}" stroke="${C.leafEdge}" stroke-width="3"/>
    <circle cx="${x}" cy="52" r="50" fill="${C.crown}" stroke="${C.leafEdge}" stroke-width="3"/>`;
  const ground = `<path d="M0 196 L320 196" stroke="${C.ground}" stroke-width="8" stroke-linecap="round"/>`;
  const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="22" fill="${C.sun}" stroke="#c9981a" stroke-width="3"/>
    <path d="M${x} ${y - 34} v-10 M${x} ${y + 34} v10 M${x - 34} ${y} h-10 M${x + 34} ${y} h10 M${x - 25} ${y - 25} l-7 -7 M${x + 25} ${y - 25} l7 -7 M${x - 25} ${y + 25} l-7 7 M${x + 25} ${y + 25} l7 7" stroke="#c9981a" stroke-width="4" stroke-linecap="round"/>`;
  const moon = (x, y) => `<path d="M${x} ${y - 22} A22 22 0 1 0 ${x + 18} ${y + 14} A17 17 0 1 1 ${x} ${y - 22} Z" fill="#e8dcb0" stroke="#b9a970" stroke-width="3"/>`;
  const wind = `<path d="M210 40 C240 30 260 50 290 38 M200 64 C236 54 258 74 296 62 M220 88 C246 80 262 96 290 86" stroke="#9fb6c9" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const steps = `<path d="M20 186 l8 -6 M40 190 l8 -6 M60 186 l8 -6" stroke="${C.ground}" stroke-width="4" stroke-linecap="round"/>`;

  const svg = (inner, label) => `<svg viewBox="0 0 320 210" role="img" aria-label="${label}">${inner}</svg>`;

  const PAGES = [
    {
      text: 'Ο σκαντζόχοιρος ξυπνάει. Γουργουρίζει η κοιλιά του. Πεινάει!',
      picture: svg(ground + sun(262, 50) + hog(150, 134, 1), 'Ο σκαντζόχοιρος ξυπνάει, ο ήλιος λάμπει'),
      ask: {
        point: ['Δείξτε τον σκαντζόχοιρο και πείτε μία λέξη: «σκαντζόχοιρος». Περιμένετε να κοιτάξει ή να δείξει κι εκείνο.',
                'Τρίψτε την κοιλιά σας και πείτε: «πεινάει».'],
        words: ['Ρωτήστε: «Πού είναι ο σκαντζόχοιρος;» Αν τον δείξει: «Ναι! Ο σκαντζόχοιρος!»',
                '«Πού είναι η κοιλιά σου;» Γουργουρίστε μαζί.'],
        talk:  ['«Πώς ξέρει ότι πεινάει;»',
                '«Εσύ τι τρως όταν ξυπνάς το πρωί;»'],
      },
    },
    {
      text: 'Περπατά, περπατά στο δάσος. Βρίσκει ένα πράσινο φύλλο. Αυτό δεν τρώγεται.',
      picture: svg(ground + steps + hog(112, 134, 0.9) + leaf(250, 160, 0.42, 30), 'Ο σκαντζόχοιρος περπατά και βρίσκει ένα φύλλο'),
      ask: {
        point: ['Δείξτε το φύλλο: «φύλλο». Αν δείξει κι εκείνο, πείτε: «Ναι, φύλλο!»',
                'Περπατήστε με τα δάχτυλα πάνω στο χέρι του παιδιού: «περπατά, περπατά».'],
        words: ['Διαβάστε «Περπατά, περ…» και σταματήστε. Περιμένετε να το συμπληρώσει.',
                '«Τι είναι αυτό;» Αν πει «φύλλο»: «Ναι, ένα πράσινο φύλλο!»'],
        talk:  ['«Γιατί δεν τρώει το φύλλο;»',
                '«Τι άλλο μπορεί να βρει στο δάσος;»'],
      },
    },
    {
      text: 'Περπατά, περπατά. Βλέπει μια μηλιά. Ψηλά, ψηλά, ένα κόκκινο μήλο!',
      picture: svg(ground + tree(214) + apple(232, 66, 0.26) + hog(70, 150, 0.6), 'Μια μηλιά με ένα κόκκινο μήλο ψηλά'),
      ask: {
        point: ['Σηκώστε το χέρι ψηλά και πείτε: «ψηλά!»',
                'Δείξτε το μήλο: «μήλο». Περιμένετε λίγο, μήπως το δείξει κι εκείνο.'],
        words: ['«Πού είναι το μήλο;» Αν το δείξει: «Ναι! Ψηλά, ψηλά!»',
                '«Τι χρώμα έχει το μήλο;»'],
        talk:  ['«Τι θα κάνει τώρα, λες;»',
                '«Εσύ πώς φτάνεις κάτι που είναι ψηλά;»'],
      },
    },
    {
      text: 'Ο σκαντζόχοιρος τεντώνεται. Δεν φτάνει. Φυσάει ο αέρας: φφφφ!',
      picture: svg(ground + tree(214) + apple(232, 66, 0.26) + wind + `<g transform="rotate(-22 140 150)">${hog(140, 150, 0.7)}</g>`, 'Ο σκαντζόχοιρος τεντώνεται και φυσάει αέρας'),
      ask: {
        point: ['Τεντωθείτε μαζί, με τα χέρια ψηλά.',
                'Φυσήξτε απαλά στο χέρι του παιδιού: «φφφ».'],
        words: ['«Φτάνει το μήλο;» Κουνήστε το κεφάλι: «Όχι, δεν φτάνει.»',
                'Φυσήξτε μαζί: «φφφφ!» Ποιος φυσάει πιο σιγά;'],
        talk:  ['«Πώς νιώθει που δεν φτάνει;»',
                '«Τι θα έκανες εσύ στη θέση του;»'],
      },
    },
    {
      text: 'Τουπ! Το μήλο πέφτει. Ο σκαντζόχοιρος το τρώει: χραμ, χραμ!',
      picture: svg(ground + tree(250) + hog(110, 140, 0.85) + apple(212, 172, 0.28), 'Το μήλο έπεσε δίπλα στον σκαντζόχοιρο'),
      ask: {
        point: ['Χτυπήστε απαλά το τραπέζι ή το γόνατο: «τουπ!»',
                'Κάντε πως τρώτε ένα μήλο: «χραμ».'],
        words: ['«Τι έκανε το μήλο;» Αν δεν απαντήσει: «Έπεσε! Τουπ!»',
                'Διαβάστε «χραμ…» και περιμένετε να πει το δεύτερο «χραμ».'],
        talk:  ['«Ποιος βοήθησε τον σκαντζόχοιρο;»',
                '«Θυμάσαι τι βρήκε πρώτα, πριν από το μήλο;»'],
      },
    },
    {
      text: 'Η κοιλιά του γέμισε. Κουλουριάζεται και κοιμάται. Καληνύχτα, σκαντζόχοιρε.',
      picture: svg(ground + moon(250, 54) + hogSleep(150, 158, 0.9), 'Ο σκαντζόχοιρος κουλουριάστηκε και κοιμάται'),
      ask: {
        point: ['Ακουμπήστε το κεφάλι στα χέρια σας: «νάνι».',
                'Κουνήστε το χέρι: «καληνύχτα».'],
        words: ['«Τι κάνει τώρα;» Αν δεν απαντήσει: «Κοιμάται.» Κάντε πως κοιμάστε μαζί.',
                'Διαβάστε «Καληνύχτα, σκαντζό…» και περιμένετε.'],
        talk:  ['«Πες μου εσύ την ιστορία από την αρχή.»',
                '«Εσύ πώς κουλουριάζεσαι όταν πας για ύπνο;»'],
      },
    },
  ];

  const COVER = svg(ground + hog(118, 140, 0.8) + apple(240, 150, 0.36), 'Ο σκαντζόχοιρος και ένα μήλο');

  window.DIAVASE = { PAGES, COVER, TITLE: 'Ο σκαντζόχοιρος και το μήλο' };
})();
