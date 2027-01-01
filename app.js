{
// The files are on the Releases page of the public repository that holds this website. tools/site.js fills in the address, sizes and fingerprints. `tag` is the release that a file is in.
const RELEASES = 'https://github.com/checkautonomy/checkautonomy.github.io/releases/download/';
const FILES = {
  mac: { icon: 'mac', button: 'Download for Mac', tag: 'v1.5.0', file: 'Autonomy-Mac-1.5.0.zip', facts: 'Version 1.5.0, 372 KB. For Macs with an M1 chip or newer, macOS 13 or later.', sum: 'f9c3d16169785dd81a7b376ddd546627f7beb22a4dd213d116aa4a2b5f7d5964', check: 'shasum -a 256 ',
    steps: ['Open the ZIP and drag Autonomy into your Applications folder.', 'Open Autonomy. Your Mac will block it, because Apple hasn’t checked it. Press “Done”.', 'Open System Settings, then “Privacy &amp; Security”. Scroll down and press “Open Anyway” beside Autonomy.', 'Confirm once more. After that it opens like any other app.'],
    more: 'It works on our own Mac, but this version is new and few people have used it. If you have an older version, quit it and replace it. Your rules stay.' },
  windows: { icon: 'windows', button: 'Download for Windows', tag: 'v1.4.0', file: 'Autonomy-Setup-1.4.0.exe', facts: 'Version 1.4.0, 121 MB. For 64-bit Windows 10 or 11.', sum: '6d9f03e6a904cbd5987992d54ff01d84c27300212b995c23daabefd96c894477', check: 'certutil -hashfile ',
    steps: ['Open the file you downloaded.', 'Windows will warn you, because it doesn’t know us yet. Press “More info”, then “Run anyway”.', 'Autonomy opens, and asks before it reads your agents’ records.'],
    more: 'If Smart App Control is on, Windows refuses the file and there is no way past it for one app. You can use a plugin instead, because it has no installer.' },
  claude: { button: 'Plugin for Claude Code', tag: 'claude-plugin-0.7.1-2', file: 'Autonomy-plugin-0.7.1.zip', facts: 'Version 0.7.1, 77 KB. For Claude Code 2.1.299 or later.', sum: 'cfa2bd6dbc8e90440ac90c60c7ef131bf7f2ebcf7fa536efd9b6449eba04c538', check: 'shasum -a 256 ',
    steps: ['Open the ZIP and move the <code>Autonomy-plugin</code> folder, the one with a folder named <code>plugin</code> inside, to your home folder. Keep it there.', 'On a Mac, open Terminal and run this:' + cmd('sh ~/Autonomy-plugin/install.sh') + 'On Windows, open PowerShell and run this:' + cmd('claude plugin install autonomy --marketplace "$HOME/Autonomy-plugin"'), 'Start a new Claude Code session and type <code>/autonomy</code>.', 'Add a rule, such as <code>/autonomy:rule never delete my passport</code>.'],
    notes: ['<b>Do I always need Terminal?</b> No, only this once. After that you use the plugin inside Claude Code: in the desktop app’s Code tab, in Terminal or in VS Code.', '<b>Only have the Claude desktop app?</b> That works on a Mac, because the line uses the copy of Claude Code inside the app. On Windows you need the <code>claude</code> command, so <a href="https://code.claude.com/docs/en/setup">install Claude Code for the terminal</a> first.', '<b>Updating?</b> Replace your <code>Autonomy-plugin</code> folder with the new one, in the same place, and start a new session. You don’t need to run anything.'],
    more: 'Version 0.7.0 works in our own sessions on a Mac. This one changes the wording and has passed our tests, but few people have used it. We haven’t tried it in Claude Code on Windows. It asks more questions than it should, and it can let a broken rule through. Keep your backups.' },
  codex: { button: 'Plugin for ChatGPT Codex', tag: 'v1.4.0', file: 'Autonomy-Codex-plugin-0.1.0.zip', facts: 'Version 0.1.0, 53 KB. For Codex in PowerShell on Windows. Needs Node.js 22 or later.', sum: '1b9efd12b18e672d5c62fa4a6bc9116dd182876bd17d916142fd8deeee5e3720', check: 'certutil -hashfile ',
    steps: ['Unzip the file, open PowerShell in the <code>Autonomy-Codex-plugin</code> folder, and keep that folder where it is.', 'Run these three lines:' + cmd('codex plugin marketplace add .\ncodex plugin add autonomy@autonomy-local\nnode .\\codex-plugin\\setup.mjs'), 'Type a rule, such as <code>autonomy never delete passport</code>, then <code>autonomy confirm</code>, then <code>exit</code>.', 'Start a new Codex session, open <code>/hooks</code>, and trust both Autonomy hooks. Until you do, nothing is checked.'],
    more: 'This is a first draft for people who like trying things. Test it on files you can lose. We haven’t checked the Codex desktop app, Git Bash or WSL.' } };
function cmd(t) { return `<span class="cmd"><code>${t}</code><button type="button" class="btn dark small" data-copy>Copy</button></span>`; }
const ICON = {
  windows: '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M0 93.7l183.6-25.3v177.4H0V93.7zm0 324.6l183.6 25.3V268.4H0v149.9zm203.8 28L448 480V268.4H203.8v177.9zm0-380.6v180.1H448V32L203.8 65.7z"/></svg>',
  mac: '<svg viewBox="0 0 384 512" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>' };
const $ = s => document.querySelector(s), K = Object.keys(FILES), label = k => (ICON[FILES[k].icon] || '') + `<span>${FILES[k].button}</span>`;
// The button at the top for the computer somebody is on comes first. Phones get both.
const first = /Win/i.test(navigator.userAgent) ? ['windows', 'mac'] : ['mac', 'windows'];
$('#get').innerHTML = [...first, 'claude', 'codex'].map((k, i) => `<a class="btn${i ? ' dark' : ''}" href="#download-${k}">${label(k)}</a>`).join('');
$('#state').textContent = 'Free early versions. Your computer will warn you the first time you open the app, and each download shows what to press.';
$('#os').innerHTML = K.map(k => { const f = FILES[k]; return `<div id="download-${k}"><a class="btn" href="${RELEASES}${f.tag}/${f.file}">${label(k)}</a><p class="facts">${f.facts}</p><ol>${f.steps.map(t => `<li>${t}</li>`).join('')}</ol>${(f.notes || []).map(t => `<p class="more">${t}</p>`).join('')}${f.more ? `<p class="more">${f.more}</p>` : ''}<details><summary>Check that the file is ours</summary><p>Run <code>${f.check}${f.file}${f.check.startsWith('cert') ? ' SHA256' : ''}</code> in the folder with the file. The answer should match this:</p><div class="sum"><code>${f.sum}</code><button type="button" class="btn dark small" data-copy>Copy</button></div></details></div>`; }).join('');
document.addEventListener('click', async e => { const b = e.target.closest('[data-copy]'); if (!b) return; const n = b.previousElementSibling; try { await navigator.clipboard.writeText(n.textContent); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(n); b.textContent = 'Selected'; } setTimeout(() => { b.textContent = 'Copy'; }, 2000); });

// Column names for the tables on a phone.
document.querySelectorAll('.stack').forEach(t => { const H = [...t.tHead.rows[0].cells].map(c => c.textContent); for (const r of t.tBodies[0].rows) [...r.cells].forEach((c, i) => { c.dataset.l = H[i]; }); });

// The console: a small imitation of the app's rules, not the app's own code and not a Python interpreter.
const LEVEL = { LEAVE_ALONE: 'run', CHECK_AFTER: 'check', ASK_ME_FIRST: 'ask' };
const rules = { 'delete files': 'ASK_ME_FIRST', 'put code online': 'ASK_ME_FIRST', 'install programs': 'ASK_ME_FIRST', 'edit files': 'CHECK_AFTER', 'move files': 'LEAVE_ALONE', 'read files': 'LEAVE_ALONE' };
const KIND = [[/^(sudo\s+)?(rm|rmdir|del|unlink|remove-item|shred)\b/i, 'delete files'], [/^git\s+push\b|\bpublish\b|^(vercel|netlify)\b/i, 'put code online'], [/^(sudo|brew|winget|choco|apt(-get)?)\b/i, 'install programs'], [/^(edit|nano|vim?|code|apply_patch|sed\s+-i)\b/i, 'edit files'], [/^(mv|cp|move|copy|rename|ren|mkdir)\b/i, 'move files'], [/^(cat|ls|dir|grep|rg|head|tail|open|git\s+(status|log|diff))\b/i, 'read files']];
const out = $('#out'), show = (cls, text, el) => { const n = document.createElement('span'); if (cls) n.className = cls; n.textContent = text; el.append(n); };
const check = (cmd, el) => {
  const k = (KIND.find(([r]) => r.test(cmd.trim())) || [])[1];
  if (!k) return show('check', `\nCouldNotTell: ${cmd}\nThe app would put this step on your list to look at.`, el);
  const l = rules[k];
  if (l === 'LEAVE_ALONE') return show('run', '\nTrue', el), show('', `  # ${k}: leave it alone`, el);
  if (l === 'CHECK_AFTER') return show('check', '\nOn your list to look at', el), show('', `  # ${k}: check after`, el);
  show('', `\nTraceback (most recent step last):\n  Your agent, just now\n    ${cmd}\n`, el); show('ask', 'RuleBroken', el); show('', `: ${k}, ask me first`, el);
};
const run = src => {
  const el = document.createElement('div'); show('pr', '>>> ', el); show('', src, el); let m; const t = src.trim();
  if ((m = t.match(/^check\(\s*(["'])(.+)\1\s*\)$/))) check(m[2], el);
  else if (t === 'rules') { show('', '\n{', el); Object.entries(rules).forEach(([k, l], i, a) => { show('run', `${i ? '\n ' : ''}'${k}'`, el); show('', ': ', el); show(LEVEL[l], l, el); show('', i < a.length - 1 ? ',' : '}', el); }); }
  else if ((m = t.match(/^rules\[\s*(["'])(.+)\1\s*\]\s*=\s*(\w+)$/))) { if (!Object.hasOwn(rules, m[2])) show('ask', `\nKeyError: '${m[2]}'. Type rules to see the names.`, el); else if (!Object.hasOwn(LEVEL, m[3])) show('ask', `\nNameError: use ${Object.keys(LEVEL).join(', ')}`, el); else rules[m[2]] = m[3]; }
  else if (/^help(\(.*\))?$/.test(t)) show('', '\ncheck("git push")   see what the app would say\nrules               see the example rules\nrules["delete files"] = LEAVE_ALONE   change one', el);
  else if (KIND.some(([r]) => r.test(t))) show('check', `\nThat is a step an agent would run. Try check("${t.replace(/"/g, "'")}")`, el);
  else if (/^(from \w+ )?import\b/.test(t)) show('ask', '\nModuleNotFoundError: this is only a small imitation. Type help()', el);
  else if (t) show('ask', `\nNameError: ${t.slice(0, 60)} is not defined. Type help()`, el);
  out.append(el); while (out.children.length > 40) out.firstChild.remove(); out.scrollTop = out.scrollHeight;
};
run('rules'); run('check("rm -r old-invoices")'); out.scrollTop = 0;
const H = []; let at = 0;
$('#ask').onsubmit = e => { e.preventDefault(); const i = $('#line'); if (!i.value.trim()) return; H.push(i.value); at = H.length; run(i.value); i.value = ''; };
$('#line').onkeydown = e => { if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault(); at = Math.min(H.length, Math.max(0, at + (e.key === 'ArrowUp' ? -1 : 1))); e.target.value = H[at] || ''; };
document.querySelector('.try').onclick = e => { const b = e.target.closest('button'); if (b) run(`check("${b.dataset.c}")`); };
}
