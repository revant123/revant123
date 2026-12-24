// Collects live numbers from GitHub, Codeforces, LeetCode and my own sites. Cached for one hour.
const REPOS = { quickkart: 'quickkart', quickserve: 'QuickServe', plant: 'plant-disease-recognition' };
const SITES = {
  quickkart: 'https://quickkart-acdk.onrender.com',
  quickserve: 'https://quick-serve-rho.vercel.app',
  plant: 'https://plant-disease-recognition-web.vercel.app',
};
const UA = { 'user-agent': 'revant-shukla-portfolio' };
const get = async (url, opt = {}, ms = 20000) => {
  const r = await fetch(url, { ...opt, headers: { ...UA, ...opt.headers }, signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
};
const safe = p => p.catch(e => (console.error(String(e)), null));
const decode = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

async function commit(repo) {
  try {
    const all = await (await get(`https://api.github.com/repos/revant123/${repo}/commits?per_page=20`)).json();
    const c = all.find(x => !x.commit.message.startsWith('Merge ')) || all[0];
    return { message: c.commit.message.split('\n')[0], date: c.commit.committer.date, url: c.html_url };
  } catch {
    const x = await (await get(`https://github.com/revant123/${repo}/commits/main.atom`)).text();
    const all = x.split('<entry>').slice(1);
    const e = all.find(y => !/<title>\s*Merge /.test(y)) || all[0];
    return {
      message: decode(e.match(/<title>([\s\S]*?)<\/title>/)[1].trim()),
      date: e.match(/<updated>(.*?)<\/updated>/)[1],
      url: e.match(/<link[^>]*href="([^"]+)"/)[1],
    };
  }
}
async function site(url) {
  const h = await (await get(url, {}, 55000)).text();
  const d = h.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  return { up: true, says: d ? decode(d[1]) : null };
}
async function codeforces() {
  const j = await (await get('https://codeforces.com/api/user.status?handle=Rizzvant1')).json();
  return { solved: new Set(j.result.filter(s => s.verdict === 'OK').map(s => s.problem.contestId + s.problem.index)).size };
}
async function leetcode() {
  const j = await (await get('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json', referer: 'https://leetcode.com/u/rizzvant11/' },
    body: JSON.stringify({ query: 'query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}} userCalendar{streak totalActiveDays}}}', variables: { u: 'rizzvant11' } }),
  })).json();
  const m = j.data.matchedUser, n = Object.fromEntries(m.submitStatsGlobal.acSubmissionNum.map(x => [x.difficulty, x.count]));
  return { solved: n.All, easy: n.Easy, medium: n.Medium, hard: n.Hard, streak: m.userCalendar.streak, days: m.userCalendar.totalActiveDays };
}
async function repos() {
  const j = await (await get('https://api.github.com/users/revant123/repos?sort=pushed&per_page=30')).json();
  return j.filter(r => !r.fork && r.name !== 'revant123').slice(0, 6).map(r => ({ name: r.name, about: r.description, lang: r.language, date: r.pushed_at, url: r.html_url }));
}

export default async function handler(req, res) {
  const keys = Object.keys(REPOS);
  const [cf, lc, rp, commits, sites] = await Promise.all([
    safe(codeforces()), safe(leetcode()), safe(repos()),
    Promise.all(keys.map(k => safe(commit(REPOS[k])))),
    Promise.all(keys.map(k => safe(site(SITES[k])))),
  ]);
  const projects = Object.fromEntries(keys.map((k, i) => [k, { commit: commits[i], site: sites[i] || { up: false } }]));
  const whole = cf && lc && rp && commits.every(Boolean) && sites.every(Boolean);
  res.setHeader('Cache-Control', `public, max-age=60, s-maxage=${whole ? 3600 : 600}`);
  res.json({ checked: new Date().toISOString(), codeforces: cf, leetcode: lc, repos: rp, projects });
}
