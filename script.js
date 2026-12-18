const CATS = {
  power: 'Power problems', slow: 'Slow computer', network: 'Internet / Network', printer: 'Printer',
  windows: 'Windows', bsod: 'Blue screen', hardware: 'Hardware', email: 'Email / Microsoft 365', cisco: 'Packet Tracer / Cisco'
};


const PROBLEMS = [
  ['power', 'PC will not turn on', 'No lights, no fans and no response when the power button is pressed.', 'Power is not reaching the PC (wall socket, cable or power supply switch).', 'Try another wall socket and a known-good power cable. Check the switch at the back of the power supply.', 'Replace the faulty cable or surge plug. If the power supply is dead, replace it.'],
  ['power', 'Turns on but no display', 'Fans spin and lights come on, but the screen stays black.', 'Loose monitor cable, wrong input source or badly seated RAM.', 'Check the cable and monitor input. Reseat the RAM. Try another monitor.', 'Reseat or replace the faulty RAM, cable or monitor.'],
  ['slow', 'PC is very slow', 'Everything takes forever: booting, opening apps, even the Start menu.', 'Too many startup programs or a nearly full drive.', 'Open Task Manager and check CPU, memory and disk use.', 'Disable unneeded startup apps and free disk space. Add RAM or an SSD if it is still slow.'],
  ['slow', 'Disk stuck at 100%', 'The PC crawls and Task Manager shows Disk at 100% almost all the time.', 'An update, scan or failing drive is keeping the disk busy.', 'Find the process using the disk in Task Manager. Run chkdsk on the drive.', 'Let the update finish or stop the heavy process. Back up and replace a failing drive.'],
  ['network', 'Wi-Fi connected but no internet', 'The PC says it is connected but no web page opens.', 'A bad IP lease or a DNS problem.', 'Run ipconfig and look for a 169.254 address. Ping 8.8.8.8 and then a website name.', 'Run ipconfig /release, ipconfig /renew and ipconfig /flushdns. Restart the router if every device is affected.'],
  ['network', 'Cannot reach the network at all', 'No connection, even on a cable.', 'A bad cable, port or network adapter.', 'Check the link lights. Try another cable and another wall port.', 'Replace the cable or port. Reinstall the network driver.'],
  ['printer', 'Printer shows offline', 'Print jobs are stuck and the printer shows offline on the PC.', 'A stuck job has stopped the print spooler service.', 'Check the print queue and the printer\'s own panel.', 'Stop the Print Spooler service, clear the queue folder, start it again and set the correct default printer.'],
  ['printer', 'Prints blank or faded pages', 'Pages come out empty, streaky or very light.', 'Empty or low ink or toner, or blocked print heads.', 'Print a test page and check the supply levels.', 'Replace the cartridge or run the head cleaning.'],
  ['windows', 'Windows will not start', 'The PC loops on startup or shows a repair screen.', 'Corrupt startup files or a failed update.', 'Boot into the recovery options and try Startup Repair.', 'Run Startup Repair, then sfc /scannow. Reinstall only after the user\'s data is backed up.'],
  ['windows', 'User cannot sign in', 'The password is rejected or the account is locked.', 'Wrong password, Caps Lock, keyboard layout or a locked account.', 'Check Caps Lock and the keyboard layout. Confirm the account is active.', 'Reset the password through your company\'s approved process. Never bypass security.'],
  ['bsod', 'Blue screen (BSOD)', 'Windows crashes to a blue screen with a stop code.', 'A faulty driver or failing RAM.', 'Write down the stop code. Boot in Safe Mode and run Windows Memory Diagnostic.', 'Roll back or update the driver. Replace faulty RAM.'],
  ['bsod', 'Random restarts', 'The PC restarts by itself, often under load.', 'Overheating or a failing power supply.', 'Check the fans, dust and temperatures.', 'Clean the fans, renew the thermal paste or replace the power supply.'],
  ['hardware', 'Keyboard or mouse not working', 'No response from the keyboard or mouse.', 'A dead battery, loose connection or driver fault.', 'Try another USB port and another device.', 'Replace the batteries or the device. Reinstall the driver.'],
  ['hardware', 'Strange noises from the PC', 'Clicking, grinding or loud fan noise.', 'A failing fan or hard drive.', 'Locate the noise. If it is the drive, back up data immediately.', 'Replace the fan or the drive.'],
  ['email', 'Outlook will not connect', 'Outlook stays on "Trying to connect" or asks for the password again and again.', 'A damaged mail profile or no internet.', 'Check the internet first, then open Outlook in Safe Mode.', 'Repair the account in the Mail settings, or create a new profile.'],
  ['email', 'Cannot sign in to Microsoft 365', 'Sign-in fails or loops.', 'Wrong credentials, a multi-factor problem or a missing licence.', 'Sign in on the web portal. Confirm the account has a licence.', 'Reset the password through the admin. Register the multi-factor method again.'],
  ['cisco', 'Ping times out in Packet Tracer', 'Pings between devices fail.', 'A wrong IP address, mask or gateway, or an interface that is down.', 'Run show ip interface brief and check every address.', 'Correct the addressing and run no shutdown on the interface.'],
  ['cisco', 'PCs cannot talk across switches', 'Devices on the same VLAN cannot reach each other.', 'A VLAN or trunk configuration mistake.', 'Run show vlan brief and show interfaces trunk.', 'Put the ports in the right VLAN and configure the trunk link.']
];

const CHECKLIST = [
  'Did you test with the user watching?', 'Did you restart and test again?', 'Did you document problem + solution + date?',
  'Did you explain the fix in simple language?', 'Did you ask "Is there anything else?"'
];

const SEED_POSTS = [
  { name: 'Sample intern', date: '2026-12-15', cat: 'printer', title: 'Printer offline in the print room', problem: 'Three print jobs were stuck in the queue and the printer showed offline on the teacher\'s PC.', fix: 'Theory: a stuck job killed the print spooler. I stopped the Print Spooler service, cleared the queue folder, started the service again and set the correct default printer. A test page printed first, then the real document with the teacher watching.', tools: 'Services, Print Management', seed: true },
  { name: 'Sample intern', date: '2026-12-15', cat: 'network', title: 'Lab PC lost internet after a power cut', problem: 'The PC said Wi-Fi was connected but no page would open. The other PCs in the room were fine.', fix: 'Theory: the router gave this PC a bad IP lease. ipconfig showed a 169.254 address, so I ran ipconfig /release, /renew and /flushdns. The PC got a proper address and pages loaded. I verified by opening three sites and pinging 8.8.8.8.', tools: 'CMD, ipconfig', seed: true }
];

const $ = (id) => document.getElementById(id);
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } }
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

function makeTabs(box, keys, labelOf, current, onPick) {
  box.replaceChildren();
  ['all', ...keys].forEach((k) => {
    const b = el('button', '', k === 'all' ? 'All' : labelOf(k));
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(k === current));
    b.addEventListener('click', () => onPick(k));
    box.appendChild(b);
  });
}


let probCat = 'all';
function renderProblems() {
  const q = $('probSearch').value.trim().toLowerCase();
  makeTabs($('probTabs'), Object.keys(CATS), (k) => CATS[k], probCat, (k) => { probCat = k; renderProblems(); });
  const list = $('probList'); list.replaceChildren();
  let shown = 0;
  Object.keys(CATS).forEach((key) => {
    if (probCat !== 'all' && probCat !== key) return;
    const items = PROBLEMS.filter((p) => p[0] === key && (p.join(' ').toLowerCase().includes(q)));
    if (!items.length) return;
    shown += items.length;
    const group = el('div', 'group'), h = el('h3', '', CATS[key]);
    h.appendChild(el('small', '', items.length + (items.length === 1 ? ' problem' : ' problems')));
    const cards = el('div', 'cards');
    items.forEach((p) => {
      const card = el('div', 'card');
      card.append(el('h4', '', p[1]), el('p', '', p[2]));
      const b = el('button', '', 'View 6-step fix \u2197'); b.type = 'button';
      b.addEventListener('click', () => openFix(p));
      card.appendChild(b); cards.appendChild(card);
    });
    group.append(h, cards); list.appendChild(group);
  });
  if (!shown) list.appendChild(el('p', 'empty', 'No problems match your search.'));
}

function openFix(p) {
  const steps = [
    ['Identify the problem', p[2] + ' Ask what changed and read the exact error message.'],
    ['Establish a theory', p[3]], ['Test the theory', p[4]],
    ['Establish a plan', 'Plan the fix, back up data if needed, and tell the user what will happen.'],
    ['Implement the solution', p[5]],
    ['Verify and document', 'Restart, test with the user watching, then write down the problem, the solution and the date.']
  ];
  const body = $('fixBody'); body.replaceChildren(el('h3', '', p[1]), el('p', 'note', CATS[p[0]]));
  const ol = el('ol');
  steps.forEach((s) => { const li = el('li'); li.append(el('b', '', s[0] + ': '), document.createTextNode(s[1])); ol.appendChild(li); });
  body.appendChild(ol);
  $('fixDialog').showModal();
}
$('fixClose').addEventListener('click', () => $('fixDialog').close());


let posts = load('intern-it-posts', []), postCat = 'all';
function renderPosts() {
  const q = $('postSearch').value.trim().toLowerCase();
  const all = [...posts, ...SEED_POSTS];
  const cats = [...Object.keys(CATS), 'other'];
  makeTabs($('postTabs'), cats, (k) => CATS[k] || 'Other', postCat, (k) => { postCat = k; renderPosts(); });
  const list = $('postList'); list.replaceChildren();
  const shown = all.filter((p) => (postCat === 'all' || p.cat === postCat) && [p.title, p.problem, p.fix, p.tools, p.name].join(' ').toLowerCase().includes(q));
  if (!shown.length) list.appendChild(el('p', 'empty', 'No solutions found yet. Be the first to publish one.'));
  const cards = el('div', 'cards');
  shown.forEach((p) => {
    const card = el('article', 'card post' + (p.seed ? '' : ' mine'));
    const head = el('header'), who = el('div', 'who', p.name);
    who.appendChild(el('small', '', new Date(p.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })));
    head.append(el('span', 'avatar', p.name.charAt(0).toUpperCase()), who, el('span', 'pill', CATS[p.cat] || 'Other'));
    card.append(head, el('h4', '', p.title), el('h5', '', 'The problem'), el('p', '', p.problem));
    const fixHead = el('h5', 'fix', 'The fix');
    card.append(fixHead, el('p', '', p.fix));
    const foot = el('footer'); foot.appendChild(el('span', '', p.tools || ''));
    if (!p.seed) {
      const del = el('button', 'del', 'Delete'); del.type = 'button';
      del.addEventListener('click', () => { posts = posts.filter((x) => x.id !== p.id); save('intern-it-posts', posts); renderPosts(); });
      foot.appendChild(del);
    }
    card.append(foot); cards.appendChild(card);
  });
  list.appendChild(cards);
}

$('postCat').append(...[...Object.keys(CATS), 'other'].map((k) => { const o = el('option', '', CATS[k] || 'Other'); o.value = k; return o; }));
$('postForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  posts.unshift({ id: Date.now(), name: f.get('name').trim(), date: new Date().toISOString(), cat: f.get('cat'), title: f.get('title').trim(), problem: f.get('problem').trim(), fix: f.get('fix').trim(), tools: f.get('tools').trim() });
  save('intern-it-posts', posts); e.target.reset(); postCat = 'all'; renderPosts();
  $('community').scrollIntoView();
});


const done = load('intern-it-checks', []);
CHECKLIST.forEach((text, i) => {
  const li = el('li'), label = el('label'), box = el('input');
  box.type = 'checkbox'; box.checked = !!done[i];
  box.addEventListener('change', () => { done[i] = box.checked; save('intern-it-checks', done); });
  label.append(box, el('span', '', text)); li.appendChild(label); $('checks').appendChild(li);
});


$('statCats').textContent = Object.keys(CATS).length;
$('statProbs').textContent = PROBLEMS.length;
$('matrixSub').textContent = PROBLEMS.length + ' problems across ' + Object.keys(CATS).length + ' categories. Pick a category or search by keyword. Each one is solved with the same 6 steps.';
$('probSearch').addEventListener('input', renderProblems);
$('postSearch').addEventListener('input', renderPosts);
const menu = document.querySelector('.menu'), nav = $('nav');
function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.innerHTML = open ? '&times;' : '&#9776;'; }
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
renderProblems(); renderPosts();