// Search over the site's own text: one ranking by keywords (BM25), one by letter
// patterns, merged with reciprocal rank fusion. Runs in the browser, no model.
// `also` holds words visitors use that the page text doesn't. It is searched, never shown.
const STOP = new Set('a an the and or of to in on for with is are was were be been do does did done doing you your yourself i my me we our it its that this these those how what which who whom where when why have has had can could would will about at by from as into than then so any some tell show give much many most work worked working ever know use used get got like cheikh seydi'.split(' '));
const stem = (w) => w.length > 4 ? w.replace(/(ations?|ating|ated|ates?|ings?|ions?|ers?|ed|es|s|e)$/, '') : w.replace(/s$/, '');
const words = (t) => (t.toLowerCase().replace(/\.js\b/g, 'js').replace(/co-op/g, 'coop').normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9+#]+/g) || []).filter((w) => !STOP.has(w)).map(stem).filter(Boolean);
const grams = (t) => words(t).flatMap((w) => { const p = ` ${w} `; return Array.from({ length: Math.max(1, p.length - 2) }, (_, i) => p.slice(i, i + 3)); });
const count = (list) => list.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());

export function createPassages({ ME, FEATURED_PROJECTS, EXPERIENCE, VOLUNTEERING, OTHER_PROJECTS, SKILLS }) {
  const P = Object.fromEntries(FEATURED_PROJECTS.map((p) => [p.id, p]));
  const E = Object.fromEntries(EXPERIENCE.map((p) => [p.id, p]));
  const stack = (p) => `Built with ${p.stack.join(', ')}.`;
  const project = (p) => `${p.tagline} ${p.description} ${stack(p)}`;
  const north = OTHER_PROJECTS[0], dfg = VOLUNTEERING[0], [evaluation, gitlab] = E.statcan.highlights;
  return [
    { id: 'home', label: 'About me', whole: true, text: `${ME.headline} ${ME.blurb}`, also: 'yourself about introduce introduction background story goal goals interest interested motivation motivates passion person who' },
    { id: 'home', label: 'Studies and availability', text: `${ME.facts[0]}, ${ME.facts[1].replace('G', 'g')}, ${ME.facts[2]}. ${ME.facts[3]}.`, also: 'study studying student school university degree education grade grades available availability hire hiring internship intern looking job start' },
    { id: 'contact', label: 'Contact', text: `Email is the fastest way to reach me: ${ME.email}.`, also: 'contact email reach message linkedin talk' },
    { id: 'chizu', label: 'ChizuCode', text: project(P.chizu), also: 'rag retrieval llm hackathon award prize won win project codebase repository' },
    { id: 'fallback', label: 'Fallback', text: project(P.fallback), also: 'computer vision edge camera iot embedded safety hackathon project hard difficult wrong went failure failed mistake challenge' },
    { id: 'soki', label: 'Soki', text: project(P.soki), also: 'hackathon award prize won win project learning education' },
    { id: 'northflow', label: 'NorthFlow', text: `${north.tagline} ${stack(north)}`, also: 'hackathon award prize won win project' },
    { id: 'nrc', label: 'NRC', text: `${E.nrc.description} ${E.nrc.badge}: ${E.nrc.role}, ${E.nrc.org}.`, also: 'next upcoming future soon research climate water job experience ai' },
    { id: 'statcan', label: 'Statistics Canada', text: `${E.statcan.description} ${E.statcan.steps.map((s) => s.text).join(' ')} ${stack(E.statcan)}`, also: 'job experience government statcan migration legacy process approach method' },
    { id: 'evaluation', label: evaluation.title, text: evaluation.text, also: 'test testing evaluate evaluation validate validation ai llm agent agents quality trust' },
    { id: 'gitlab', label: gitlab.title, text: gitlab.text, also: 'lead leader leadership led initiative teach teaching mentor communication teamwork' },
    { id: 'jasmine', label: 'Jasmine Conseil', text: `${E.jasmine.description} ${stack(E.jasmine)}`, also: 'job experience machine learning ml model classification classifier accuracy deploy deployment production' },
    { id: 'dfg', label: 'Develop for Good', text: dfg.description, also: 'volunteer volunteering volunteered community nonprofit charity accessibility website frontend' },
    { id: 'skills', label: 'Toolkit', text: SKILLS.map((g) => `${g.group}: ${g.items.join(', ').replace(' ↗', '')}.`).join(' '), also: 'skill skills language languages programming framework frameworks tool tools technology stack' },
  ];
}

export function createIndex(passages) {
  const docs = passages.map((p) => {
    const all = `${p.label} ${p.label} ${p.text} ${p.also} ${p.also}`, w = words(all);
    return { w: count(w), n: w.length, g: count(grams(all)) };
  });
  const N = docs.length, avg = docs.reduce((s, d) => s + d.n, 0) / N;
  const idf = (key, term) => { const n = docs.reduce((s, d) => s + d[key].has(term), 0); return Math.log(1 + (N - n + .5) / (n + .5)); };
  const vector = (m) => {
    const v = [...m].map(([t, c]) => [t, (1 + Math.log(c)) * idf('g', t)]);
    const len = Math.hypot(...v.map(([, x]) => x)) || 1;
    return new Map(v.map(([t, x]) => [t, x / len]));
  };
  const vectors = docs.map((d) => vector(d.g));
  const dot = (a, b) => { let s = 0; for (const [t, x] of a) s += x * (b.get(t) || 0); return s; };
  const bm25 = (q, d) => q.reduce((s, t) => {
    const f = d.w.get(t) || 0;
    return s + idf('w', t) * f * 2.2 / (f + 1.2 * (.25 + .75 * d.n / avg));
  }, 0);
  // Drop anything far weaker than the best match, so weak hits do not pad the list.
  const rank = (scores, floor) => {
    const min = Math.max(floor, Math.max(...scores) * .45);
    return new Map(scores.map((s, i) => [i, s]).filter(([, s]) => s > min).sort((a, b) => b[1] - a[1]).map(([i], r) => [i, r + 1]));
  };
  const bestSentence = (text, terms, shared) => {
    const all = text.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);
    const score = (s) => words(s).filter((w) => terms.has(w)).length + new Set(grams(s).filter((g) => shared.has(g))).size / 100;
    const best = all.reduce((a, s) => (score(s) > score(a) ? s : a), all[0]);
    return terms.size && words(best).some((w) => terms.has(w)) ? best : all.slice(0, 2).join(' ');
  };

  return (query, top = 3) => {
    // "Tell me about yourself" has no searchable words left, so ask for the introduction.
    const asked = words(query).length ? query : /\b(you|yourself|cheikh|seydi)\b/i.test(query) ? 'introduction' : '';
    const q = words(asked);
    if (!q.length) return [];
    const v = vector(count(grams(asked)));
    const keyword = rank(docs.map((d) => bm25(q, d)), 0);
    const fuzzy = rank(vectors.map((d) => dot(v, d)), .12);
    // Letter matches alone only count when no keyword matches ("vision" is inside "division").
    const ids = keyword.size ? keyword.keys() : fuzzy.keys();
    const terms = new Set(q), shared = new Set(grams(asked));
    const rrf = (r) => (r ? 1 / (60 + r) : 0);
    return [...ids]
      .map((i) => ({ ...passages[i], score: rrf(keyword.get(i)) + rrf(fuzzy.get(i)), answer: passages[i].whole ? passages[i].text : bestSentence(passages[i].text, terms, shared) }))
      .sort((a, b) => b.score - a.score).slice(0, top);
  };
}
