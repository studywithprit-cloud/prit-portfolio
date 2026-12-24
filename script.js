(() => {
  'use strict';

  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');

  const setMenuOpen = (open) => {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
  };

  toggle?.addEventListener('click', () => {
    setMenuOpen(!nav.classList.contains('is-open'));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const sectionIds = ['home', 'arcade', 'about', 'skills', 'projects', 'experience', 'contact'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const navLinks = [...(nav?.querySelectorAll('a[href^="#"]') || [])];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('is-active', active);
        });
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  const form = document.querySelector('[data-contact-form]');
  const status = document.querySelector('[data-form-status]');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      if (status) status.textContent = 'Please complete every field.';
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:pritbhatt2010@gmail.com?subject=${subject}&body=${body}`;
    if (status) status.textContent = 'Opening your email client…';

  });
})();
// Single-step movement and shortest routes on a four-neighbour grid.
const maps = [
 ['...#.......','.#.#.#####.','.#...#.....','.#####.###.','.....#.#...','####.#.#.##','.......#...'],
 ['.#.........','.#.#######.','...#...#...','####.#.#.#.','.....#...#.','.#########.','...........'],
 ['....#......','###.#.####.','..#.#.#....','..#...#.###','..#####...#','.......##.#','###........']
];
const board = document.querySelector('#board');
const directions = { L:-1, R:1, U:-11, D:11 };
let level = 0, player, moves, hint, map, best;
function free(a,b) {
  return map[b] === '.' && (Math.abs(a-b) === 11 || Math.floor(a/11) === Math.floor(b/11));
}
function path(start) {
  const queue = [[start]], seen = new Set([start]);
  for (const route of queue) {
    const a = route.at(-1);
    if (a === map.length-1) return route;
    for (const delta of Object.values(directions)) {
      const b = a+delta;
      if (free(a,b) && !seen.has(b)) {
        seen.add(b);
        queue.push([...route,b]);
      }
    }
  }
}
function draw() {
  const end = map.length-1;
  const route = hint ? path(player) : [];
  board.replaceChildren(...Array.from(map,(cell,i)=>{
    const tile = document.createElement('i');
    tile.className = i===player ? (player===end ? 'me arrived' : 'me') : i===end ? 'goal' : cell==='#' ? 'wall' : route.includes(i) ? 'trail' : '';
    return tile;
  }));
  const result = player===end ? (moves===best ? 'Perfect delivery!' : 'Delivered!') : 'Map '+(level+1);
  document.querySelector('#score').textContent = result+' · '+moves+' moves · Best '+best;
  document.querySelector('#hint').textContent = hint ? 'Hide route' : 'Show route';
}
function restart() {
  map = maps[level].join('');
  player = moves = 0;
  hint = false;
  best = path(0).length-1;
  draw();
}
function move(dir) {
  const b = player+directions[dir];
  if (player===map.length-1 || !free(player,b)) return;
  player=b;
  moves++;
  draw();
}
if (board) {
  restart();
  document.querySelector('#hint').onclick=()=>{hint=!hint;draw()};
  document.querySelector('#reset').onclick=restart;
  document.querySelector('#next').onclick=()=>{level=(level+1)%maps.length;restart()};
  document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>move(b.dataset.dir));
  document.querySelector('.arcade').addEventListener('keydown',e=>{
    if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key[5]);}
  });
  let start;
  board.onpointerdown=e=>{start=e;board.setPointerCapture(e.pointerId)};
  board.onpointerup=e=>{
    if(!start)return;
    const x=e.clientX-start.clientX, y=e.clientY-start.clientY;
    if(Math.max(Math.abs(x),Math.abs(y))>14)move(Math.abs(x)>Math.abs(y)?(x>0?'R':'L'):(y>0?'D':'U'));
    start=null;
  };
  const pause = document.querySelector('.pause');
  pause.onclick=()=>{
    const paused=document.querySelector('.scene').classList.toggle('paused');
    pause.textContent=paused?'▶':'Ⅱ';
    pause.setAttribute('aria-label',paused?'Resume snowfall':'Pause snowfall');
  };
}
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button=>button.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  document.querySelectorAll('[data-category]').forEach(card=>{
    card.hidden=button.dataset.filter!=='All' && button.dataset.filter!==card.dataset.category;
  });
});
