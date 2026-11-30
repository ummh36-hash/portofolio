/* =========================================================
   Portofolio Umamah — animasi.js
   Komponen React (React 18 via CDN): teks diketik, progres scroll,
   kursor custom, simbol kode melayang, tilt 3D, tombol magnet,
   dan folder yang bisa di-drag. Ditulis dalam JSX lalu
   dikompilasi ke JavaScript biasa agar ringan dibuka di HP.
   ========================================================= */
const {
  useState,
  useEffect,
  useRef
} = React;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = window.matchMedia('(pointer: fine)').matches;

/* 1. Teks berganti seperti diketik */
function Typing({
  words
}) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    if (REDUCED) {
      setText(word);
      const t = setTimeout(() => setI(i + 1), 2200);
      return () => clearTimeout(t);
    }
    let t;
    if (!del && text === word) t = setTimeout(() => setDel(true), 1600);else if (del && text === '') {
      setDel(false);
      setI(i + 1);
    } else t = setTimeout(() => setText(word.slice(0, text.length + (del ? -1 : 1))), del ? 40 : 85);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return /*#__PURE__*/React.createElement("span", null, "> ", text, /*#__PURE__*/React.createElement("span", {
    className: "caret"
  }));
}

/* 2. Bar progres scroll di atas */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1));
    };
    on();
    window.addEventListener('scroll', on, {
      passive: true
    });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "progress",
    style: {
      transform: `scaleX(${p})`
    }
  });
}

/* 3. Kursor custom yang mengikuti mouse */
function Cursor() {
  const dot = useRef(),
    ring = useRef();
  const [big, setBig] = useState(false);
  useEffect(() => {
    document.body.classList.add('has-cursor');
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y,
      raf;
    const move = e => {
      x = e.clientX;
      y = e.clientY;
      setBig(!!e.target.closest('a,button,.folder-ic,.post-card,.thumb'));
    };
    const loop = () => {
      rx += (x - rx) * .18;
      ry += (y - ry) * .18;
      dot.current.style.transform = `translate(${x}px,${y}px)`;
      ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('mousemove', move);
    loop();
    return () => {
      removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-cursor');
    };
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    ref: ring,
    className: 'cursor-ring' + (big ? ' big' : '')
  }), /*#__PURE__*/React.createElement("div", {
    ref: dot,
    className: "cursor-dot"
  }));
}

/* 4. Simbol kode melayang di hero, ikut bergeser saat mouse bergerak */
function Particles() {
  const box = useRef();
  const items = useRef(Array.from({
    length: FINE ? 22 : 9
  }, (_, k) => ({
    s: ['{ }', '</>', ';', '( )', '=>', '[ ]', '#', '&&', '++', '//'][k % 10],
    x: Math.random() * 100,
    y: Math.random() * 100,
    z: .3 + Math.random() * 1.2,
    d: 4 + Math.random() * 5,
    c: ['#6B1A1A', '#F4A6C0', '#F9A55B', '#8FB8F2', '#B9DE6A'][k % 5]
  }))).current;
  useEffect(() => {
    if (REDUCED || !FINE) return;
    const on = e => {
      const dx = e.clientX / innerWidth - .5,
        dy = e.clientY / innerHeight - .5;
      box.current.querySelectorAll('[data-z]').forEach(el => {
        const z = +el.dataset.z;
        el.style.translate = `${-dx * 40 * z}px ${-dy * 40 * z}px`;
      });
    };
    addEventListener('mousemove', on);
    return () => removeEventListener('mousemove', on);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: box,
    style: {
      position: 'absolute',
      inset: 0
    }
  }, items.map((p, k) => /*#__PURE__*/React.createElement("span", {
    key: k,
    "data-z": p.z,
    className: "particle",
    style: {
      left: p.x + '%',
      top: p.y + '%',
      color: p.c,
      fontSize: `${.8 + p.z * .6}rem`,
      '--d': p.d + 's',
      animationDelay: `-${p.d * Math.random()}s`
    }
  }, p.s)));
}

/* 5. Efek interaktif pada elemen yang sudah ada */
function Interactions() {
  useEffect(() => {
    if (REDUCED) return;
    const offs = [];
    const listen = (t, ev, fn, o) => {
      t.addEventListener(ev, fn, o);
      offs.push(() => t.removeEventListener(ev, fn, o));
    };

    // a) Tilt 3D pada kartu (pakai delegasi supaya kartu proyek dari GitHub ikut kena)
    if (FINE) {
      const SEL = '.hero-visual,.window,.post-card,.thumb,.folder,.card';
      let cur = null;
      listen(document, 'mousemove', e => {
        const el = e.target.closest(SEL);
        if (cur && cur !== el) {
          cur.style.transform = '';
          cur = null;
        }
        if (!el) return;
        const rv = el.closest('.reveal');
        if (rv && !rv.classList.contains('show')) return;
        cur = el;
        el.classList.add('tilt');
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5,
          py = (e.clientY - r.top) / r.height - .5;
        const k = el.matches('.hero-visual,.window') ? 10 : 7;
        el.style.transform = `perspective(900px) rotateY(${px * k}deg) rotateX(${-py * k}deg) scale(1.02)`;
      });
      listen(document, 'mouseleave', () => {
        if (cur) cur.style.transform = '';
        cur = null;
      });

      // b) Tombol "magnet" yang tertarik ke kursor
      document.querySelectorAll('.select-box,.btn,.social,.hero-social a').forEach(el => {
        listen(el, 'mousemove', e => {
          const r = el.getBoundingClientRect();
          el.style.translate = `${(e.clientX - r.left - r.width / 2) * .3}px ${(e.clientY - r.top - r.height / 2) * .4}px`;
        });
        listen(el, 'mouseleave', () => el.style.translate = '');
      });
    }

    // c) Folder di hero bisa di-drag lalu memantul balik; klik = lompat ke bagian terkait
    const TARGET = {
      f1: '#stack',
      f2: '#stack',
      f3: '#projects',
      f4: '#stack'
    };
    document.querySelectorAll('.folder-ic').forEach(el => {
      let sx,
        sy,
        moved = false,
        down = false;
      listen(el, 'pointerdown', e => {
        down = true;
        moved = false;
        sx = e.clientX;
        sy = e.clientY;
        el.setPointerCapture(e.pointerId);
        el.classList.add('dragging');
      });
      listen(el, 'pointermove', e => {
        if (!down) return;
        const dx = e.clientX - sx,
          dy = e.clientY - sy;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        el.style.translate = `${dx}px ${dy}px`;
      });
      const up = () => {
        if (!down) return;
        down = false;
        el.classList.remove('dragging');
        el.style.translate = '';
        el.classList.remove('pop');
        void el.offsetWidth;
        el.classList.add('pop');
        if (!moved) {
          const key = [...el.classList].find(c => TARGET[c]);
          setTimeout(() => document.querySelector(TARGET[key])?.scrollIntoView({
            behavior: 'smooth'
          }), 300);
        }
      };
      listen(el, 'pointerup', up);
      listen(el, 'pointercancel', up);
    });
    return () => offs.forEach(f => f());
  }, []);
  return null;
}

/* Pasang komponen ke halaman */
ReactDOM.createRoot(document.getElementById('typing-root')).render( /*#__PURE__*/React.createElement(Typing, {
  words: ['Web Developer', 'Mahasiswi IDN Polytechnic', 'UI Enthusiast', 'Problem Solver', 'Pecinta kode rapi ✨']
}));
ReactDOM.createRoot(document.getElementById('particles-root')).render( /*#__PURE__*/React.createElement(Particles, null));
const fx = document.createElement('div');
document.body.appendChild(fx);
ReactDOM.createRoot(fx).render( /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ScrollProgress, null), FINE && !REDUCED && /*#__PURE__*/React.createElement(Cursor, null), /*#__PURE__*/React.createElement(Interactions, null)));

// petunjuk kecil di atas foto
const hint = document.createElement('span');
hint.className = 'drag-hint';
hint.textContent = '↔ geser foldernya!';
document.querySelector('.hero-visual')?.prepend(hint);
