// The picture cards of «Η μέρα μας με εικόνες», shared by the game and the
// printable page. Each icon is drawn on a 64x64 grid with one line style.
// Shapes with class "f" carry colour; the "less ink" print option turns them white.
(function () {
  const C = {
    sun: '#f2c14e', red: '#c8473a', coral: '#e07a5f', blue: '#3f7cac', sky: '#7fb3e0',
    pale: '#dfe9f2', teal: '#5aa6a0', sand: '#c9a679', wheat: '#f4d6b0', sage: '#a7c4a0',
    lilac: '#9fb7d9', white: '#ffffff', orange: '#e9a23b', ink: '#2b2a26',
  };
  const f = (colour) => `class="f" fill="${colour}"`;
  const SHIRT = 'M22 10l-12 8 5 10 6-3v29h22V25l6 3 5-10-12-8c-2 4-6 6-10 6s-8-2-10-6z';

  const CARDS = [
    { id: 'wake', label: 'Ξυπνάω', icon: `<path ${f(C.sun)} d="M18 44a14 14 0 0 1 28 0z"/><path d="M8 44h48M32 14v7M14 24l5 5M50 24l-5 5M6 35h6M52 35h6M18 52h28"/>` },
    { id: 'toilet', label: 'Τουαλέτα', icon: `<rect ${f(C.pale)} x="18" y="8" width="20" height="16" rx="3"/><path ${f(C.white)} d="M10 28h40c0 10-6 16-14 17l2 11H22l2-11c-8-1-14-7-14-17z"/><path d="M10 28h40"/>` },
    { id: 'hands', label: 'Πλένω τα χέρια', icon: `<path d="M10 18h22a6 6 0 0 1 6 6v3M20 18v-6h6v6M14 12h18"/><path ${f(C.sky)} d="M38 31c-3 4-4 6-4 8a4 4 0 0 0 8 0c0-2-1-4-4-8z"/><path ${f(C.white)} d="M8 46h48c-2 8-10 12-24 12S10 54 8 46z"/><circle cx="20" cy="40" r="3"/><circle cx="27" cy="36" r="2"/>` },
    { id: 'teeth', label: 'Πλένω τα δόντια', icon: `<path ${f(C.white)} d="M14 12c-6 0-8 6-7 12 1 5 3 8 4 14 1 5 2 12 5 12s3-8 5-12c1-2 3-2 4 0 2 4 2 12 5 12s4-7 5-12c1-6 3-9 4-14 1-6-1-12-7-12-4 0-6 2-9 2s-5-2-9-2z"/><g transform="rotate(12 53 36)"><rect ${f(C.teal)} x="50" y="24" width="6" height="34" rx="3"/><rect ${f(C.white)} x="47" y="14" width="12" height="10" rx="2"/><path d="M50 14V8M53 14V8M56 14V8"/></g>` },
    { id: 'dress', label: 'Ντύνομαι', icon: `<path ${f(C.coral)} d="${SHIRT}"/><path d="M26 40h12"/>` },
    { id: 'breakfast', label: 'Πρωινό', icon: `<path ${f(C.sun)} d="M8 32h44c0 12-10 20-22 20S8 44 8 32z"/><path d="M22 56h16M22 24c-3-4 3-6 0-10M31 24c-3-4 3-6 0-10M44 30l10-16"/><ellipse ${f(C.white)} cx="56" cy="11" rx="3" ry="5" transform="rotate(32 56 11)"/>` },
    { id: 'eat', label: 'Φαγητό', icon: `<circle ${f(C.white)} cx="32" cy="34" r="16"/><circle cx="32" cy="34" r="9"/><path d="M8 14v12a3 3 0 0 0 6 0V14M11 14v40M54 28v26"/><ellipse ${f(C.white)} cx="54" cy="20" rx="4" ry="7"/>` },
    { id: 'water', label: 'Νερό', icon: `<path ${f(C.sky)} stroke="none" d="M20.5 30h23l-2.2 25H22.7z"/><path d="M18 10h28l-4 46H22z"/><path d="M20.5 30h23"/>` },
    { id: 'shoes', label: 'Παπούτσια', icon: `<path ${f(C.teal)} d="M8 46V26c0-2 2-4 4-4h6c2 6 8 8 14 8 8 0 12 4 22 6 4 1 4 10 0 10z"/><path ${f(C.white)} d="M8 46h48v5H8z"/><path d="M20 31l5-3M27 33l4-3"/>` },
    { id: 'jacket', label: 'Μπουφάν', icon: `<path ${f(C.blue)} d="M24 8 12 13 6 40l7 2 4-15v29h30V27l4 15 7-2-6-27-12-5-8 6z"/><path d="M32 14v42M21 42h6M37 42h6"/>` },
    { id: 'bag', label: 'Τσάντα', icon: `<path d="M24 16v-3a8 8 0 0 1 16 0v3"/><rect ${f(C.orange)} x="14" y="16" width="36" height="42" rx="10"/><rect ${f(C.white)} x="20" y="36" width="24" height="14" rx="4"/><path d="M28 36v5"/>` },
    { id: 'car', label: 'Αυτοκίνητο', icon: `<path ${f(C.red)} d="M6 46V35l6-2 6-13h26l8 13 6 2v11z"/><path ${f(C.pale)} d="M21 24h9v9H16z"/><path ${f(C.pale)} d="M34 24h8l5 9H34z"/><circle ${f(C.ink)} cx="18" cy="47" r="6"/><circle ${f(C.ink)} cx="46" cy="47" r="6"/>` },
    { id: 'walk', label: 'Βόλτα', icon: `<ellipse ${f(C.sage)} cx="22" cy="44" rx="7" ry="11"/><circle cx="17" cy="29" r="2"/><circle cx="22" cy="27.5" r="2"/><circle cx="27" cy="29" r="2"/><ellipse ${f(C.sage)} cx="42" cy="26" rx="7" ry="11"/><circle cx="37" cy="11" r="2"/><circle cx="42" cy="9.5" r="2"/><circle cx="47" cy="11" r="2"/>` },
    { id: 'park', label: 'Παιδική χαρά', icon: `<path d="M12 56V18M22 56V18M12 27h10M12 37h10M12 47h10M10 18h18M6 56h52"/><path ${f(C.sun)} d="M22 18h6c8 0 10 30 28 33v5c-22-2-24-31-30-31h-4z"/>` },
    { id: 'school', label: 'Σχολείο', icon: `<path d="M32 12V3l8 3-8 3"/><path ${f(C.wheat)} d="M8 28 32 12l24 16v28H8z"/><path ${f(C.blue)} d="M27 56V42h10v14"/><rect ${f(C.white)} x="14" y="33" width="8" height="8"/><rect ${f(C.white)} x="42" y="33" width="8" height="8"/>` },
    { id: 'play', label: 'Παιχνίδι', icon: `<rect ${f(C.red)} x="8" y="36" width="20" height="20" rx="2"/><rect ${f(C.blue)} x="34" y="36" width="20" height="20" rx="2"/><rect ${f(C.sun)} x="21" y="12" width="20" height="20" rx="2" transform="rotate(8 31 22)"/>` },
    { id: 'tidy', label: 'Μαζεύω τα παιχνίδια', icon: `<rect ${f(C.blue)} x="24" y="4" width="14" height="14" rx="2"/><path d="M31 21v8M27 25l4 4 4-4"/><path ${f(C.sand)} d="M10 32h44v24H10z"/><path d="M10 32 4 24M54 32l6-8"/>` },
    { id: 'bath', label: 'Μπάνιο', icon: `<path d="M12 30V14a6 6 0 0 1 12 0"/><circle cx="28" cy="23" r="4"/><circle cx="38" cy="19" r="5"/><circle cx="47" cy="25" r="3"/><path ${f(C.white)} d="M6 30h52v6c0 10-8 16-18 16H24C14 52 6 46 6 36z"/><path d="M16 52l-2 6M48 52l2 6"/>` },
    { id: 'pyjamas', label: 'Πιτζάμες', icon: `<path ${f(C.lilac)} d="${SHIRT}"/><path ${f(C.sun)} d="M35 28a7 7 0 1 0 7 10 6 6 0 1 1-7-10z"/><path d="M26 30v4M24 32h4"/>` },
    { id: 'book', label: 'Βιβλίο', icon: `<path ${f(C.white)} d="M32 16c-6-4-14-5-24-4v38c10-1 18 0 24 4 6-4 14-5 24-4V12c-10-1-18 0-24 4z"/><path d="M32 16v38M14 22h12M14 30h12M14 38h8M38 22h12M38 30h12M38 38h8"/>` },
    { id: 'hug', label: 'Αγκαλιά', icon: `<path ${f(C.coral)} d="M32 54C14 42 6 32 6 22a12 12 0 0 1 26-6 12 12 0 0 1 26 6c0 10-8 20-26 32z"/>` },
    { id: 'sleep', label: 'Ύπνος', icon: `<path ${f(C.sun)} d="M44 6a9 9 0 1 0 10 13 8 8 0 1 1-10-13z"/><path d="M8 22v34M56 48v8"/><rect ${f(C.white)} x="12" y="30" width="14" height="8" rx="4"/><path ${f(C.lilac)} d="M8 38h48v10H8z"/>` },
    { id: 'quiet', label: 'Ήσυχη ώρα', icon: `<circle ${f(C.sand)} cx="21" cy="12" r="5"/><circle ${f(C.sand)} cx="43" cy="12" r="5"/><ellipse ${f(C.sand)} cx="32" cy="48" rx="14" ry="11"/><circle ${f(C.sand)} cx="32" cy="24" r="12"/><ellipse ${f(C.wheat)} cx="32" cy="28" rx="5" ry="4"/><circle ${f(C.ink)} stroke="none" cx="27" cy="21" r="1.8"/><circle ${f(C.ink)} stroke="none" cx="37" cy="21" r="1.8"/>` },
    { id: 'shop', label: 'Ψώνια', icon: `<path ${f(C.pale)} d="M15 18h41l-6 22H19z"/><path d="M4 10h8l7 30h31M19 40l-3 6h34"/><circle cx="22" cy="52" r="4"/><circle cx="46" cy="52" r="4"/>` },
    { id: 'draw', label: 'Ζωγραφική', icon: `<rect ${f(C.white)} x="8" y="10" width="36" height="44" rx="3"/><path stroke="${C.blue}" d="M14 40c6-10 10 4 16-6s8 4 10-2"/><path ${f(C.red)} d="M44 50 55 24l5 2-11 26z"/><path d="M44 50l-1 6 6-4"/>` },
    { id: 'visit', label: 'Επίσκεψη', icon: `<path ${f(C.wheat)} d="M8 30 32 12l24 18v26H8z"/><path ${f(C.coral)} d="M32 50c-8-5-10-9-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 3-2 7-10 12z"/>` },
  ];

  const PRESETS = {
    morning: { name: 'Το πρωί μας', cards: ['toilet', 'dress', 'breakfast', 'teeth', 'shoes'] },
    evening: { name: 'Το βράδυ μας', cards: ['bath', 'pyjamas', 'teeth', 'book', 'sleep'] },
    out: { name: 'Βγαίνουμε έξω', cards: ['toilet', 'shoes', 'jacket', 'car', 'park'] },
    own: { name: 'Η δική μας σειρά', cards: ['play', 'tidy', 'hug'] },
  };

  const byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));
  function svg(id, extra) {
    const c = byId[id];
    if (!c) return '';
    return `<svg viewBox="0 0 64 64" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra ? ' ' + extra : ''}>${c.icon}</svg>`;
  }

  window.MeraCards = { CARDS, PRESETS, byId, svg };
})();
