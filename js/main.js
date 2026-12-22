/* Hotel Bordo — interações
   Conteúdo repetido (quartos, experiências, comodidades, arredores) fica nos
   arrays abaixo: edite aqui para trocar textos, preços e fotos. */
{
  const doc = document.documentElement;
  doc.classList.add('js');

  const arrow = '<svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

  const rooms = [
    { name: 'Quarto Clássico', art: 'do', img: 'img/quarto-classico.jpg', alt: 'Quarto com cama de casal, cabeceira estofada e janela ampla', size: '24 m²', bed: 'Cama queen', view: 'Vista para a rua', price: '890',
      desc: 'Compacto e silencioso, com janelas antirruído voltadas para as árvores da rua. Ideal para quem vem a trabalho.' },
    { name: 'Quarto Superior', art: 'do', img: 'img/quarto-superior.jpg', alt: 'Quarto com cama king e portas abertas para uma varanda francesa', size: '32 m²', bed: 'Cama king', view: 'Varanda francesa', price: '1.180',
      desc: 'Mais espaço, mesa de trabalho em madeira maciça e banheiro com ducha de chuva e amenidades autorais.' },
    { name: 'Suíte Jardim', art: 'da', img: 'img/suite-jardim.jpg', alt: 'Suíte com cama king, madeira escura e portas abertas para o jardim', size: '48 m²', bed: 'Cama king', view: 'Jardim interno', price: '1.790', tag: 'Suíte',
      desc: 'Sala de estar separada, banheira e portas que se abrem para o jardim interno do edifício. O lugar mais quieto do hotel.' }
  ];

  const exps = [
    { title: 'Salão Bordo', when: 'Café da manhã, almoço e jantar', img: 'img/restaurante.jpg', alt: 'Salão do restaurante com mesas de madeira e luz baixa',
      text: 'Cozinha brasileira contemporânea feita com ingredientes de pequenos produtores do interior paulista. O café da manhã é servido à mesa, sem bufê e sem pressa.' },
    { title: 'O Balcão', when: 'Todos os dias, das 18h à 1h', img: 'img/bar.jpg', alt: 'Bar com balcão de madeira, garrafas iluminadas e banquetas',
      text: 'Coquetelaria clássica, uma carta curta de vinhos naturais e discos de vinil escolhidos pela casa. Aberto também para quem não está hospedado.' },
    { title: 'Spa e bem-estar', when: 'Com hora marcada, das 9h às 21h', img: 'img/spa.jpg', alt: 'Sala de tratamento com maca, velas e luz natural',
      text: 'Duas salas de tratamento, sauna seca e um cardápio enxuto de massagens. Para depois de um dia inteiro andando pela cidade.' },
    { title: 'Piscina no pátio', when: 'Das 7h às 22h', img: 'img/piscina.jpg', alt: 'Piscina no pátio cercada de árvores, ao fim da tarde',
      text: 'Piscina aquecida no pátio interno, cercada de plantas e iluminada à noite. O melhor lugar do hotel para terminar o dia.' }
  ];

  const ic = {
    wifi: '<path d="M2 9.5a15 15 0 0 1 20 0M5.5 13a10 10 0 0 1 13 0M9 16.5a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r=".6"/>',
    cafe: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    gym: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
    car: '<path d="M4 16V12l2-5h12l2 5v4M4 16h16M4 16v2.5M20 16v2.5M4 12h16"/><circle cx="7.5" cy="14" r=".6"/><circle cx="16.5" cy="14" r=".6"/>',
    plane: '<path d="M10.5 13.5 3 11l1.5-1.5 8 .5 4.5-4.5a1.8 1.8 0 0 1 2.5 2.5L15 12.5l.5 8L14 22l-2.5-7.5L8 18v2.5L6.5 22 5 19l-3-1.5L3.5 16H6l3.5-3.5"/>',
    bell: '<path d="M4 17h16M5.5 17a6.5 6.5 0 0 1 13 0M12 8.5V7M10 7h4M3 20h18"/>'
  };
  const amen = [
    ['wifi', 'Wi-Fi rápido', 'Em todo o hotel, sem senha'],
    ['cafe', 'Café da manhã à mesa', 'Servido das 7h às 11h'],
    ['gym', 'Academia', 'Aberta 24 horas'],
    ['car', 'Manobrista', 'Na porta do hotel'],
    ['plane', 'Traslado', 'Congonhas e Guarulhos, sob reserva'],
    ['bell', 'Concierge', 'Reservas, ingressos e roteiros pela cidade']
  ];

  /* [nome, minutos, como, direção aproximada em graus (0 = norte)] */
  const near = [
    ['Avenida Paulista', 6, 'a pé', 35],
    ['Rua Oscar Freire', 8, 'a pé', 285],
    ['MASP', 12, 'a pé', 345],
    ['Parque Ibirapuera', 15, 'de carro', 160],
    ['Aeroporto de Congonhas', 25, 'de carro', 200],
    ['Aeroporto de Guarulhos', 50, 'de carro', 50]
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#room-list').innerHTML = rooms.map((r, i) => `
    <article class="room rv" style="--d:${i * 0.12}s">
      <div class="room-pic">
        <img src="${r.img}" alt="${r.alt}" loading="lazy">
        <button class="curtain" type="button" aria-pressed="false" data-name="${r.art} ${r.name}" aria-label="Abrir a cortina ${r.art} ${r.name}">
          <span class="cl" aria-hidden="true"></span><span class="cr" aria-hidden="true"></span>
          <span class="c-hint" aria-hidden="true">Ver o quarto</span>
        </button>
        ${r.tag ? `<span class="room-tag">${r.tag}</span>` : ''}
      </div>
      <div class="room-body">
        <h3>${r.name}</h3>
        <p class="room-meta"><span>${r.size}</span><span>${r.bed}</span><span>${r.view}</span></p>
        <p class="room-desc">${r.desc}</p>
        <div class="room-foot">
          <span class="price">a partir de <b>R$ ${r.price}</b> / noite</span>
          <a class="more" href="#reserva" data-room="${r.name}">Reservar ${arrow}</a>
        </div>
      </div>
    </article>`).join('');

  $('#exp-list').innerHTML = exps.map(e => `
    <article class="ex">
      <div class="ex-pic"><img src="${e.img}" alt="${e.alt}" loading="lazy"></div>
      <div class="ex-txt">
        <p class="ex-when rv">${e.when}</p>
        <h3 class="rv">${e.title}</h3>
        <p class="rv">${e.text}</p>
      </div>
    </article>`).join('');

  $('#amen-list').innerHTML = amen.map(([k, t, s], i) => `
    <li class="rv" style="--d:${i * 0.06}s"><span class="amen-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[k].replace(/<(path|circle) /g, '<$1 pathLength="1" ')}</svg></span><strong>${t}</strong><small>${s}</small></li>`).join('');

  /* Localização: lista de lugares e diagrama de distâncias em tempo */
  $('#near').innerHTML = near.map(([p, m, how], i) => `
    <li><button type="button" class="nb" data-i="${i}"><span>${p}</span><span class="t">${m} min ${how}</span></button></li>`).join('');

  const rad = m => 40 + 250 * Math.sqrt(m / 50);
  const pos = (m, deg) => { const a = deg * Math.PI / 180, r = rad(m); return [r * Math.sin(a), -r * Math.cos(a)]; };
  const rings = [5, 15, 30, 50];
  const svg = $('#radar-svg');
  svg.innerHTML = `
    <defs>
      <radialGradient id="glow"><stop offset="0" stop-color="#f2e9da" stop-opacity=".16"/><stop offset="1" stop-color="#f2e9da" stop-opacity="0"/></radialGradient>
      <linearGradient id="sweepg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f2e9da" stop-opacity="0"/><stop offset="1" stop-color="#f2e9da" stop-opacity=".14"/></linearGradient>
    </defs>
    <circle r="300" fill="url(#glow)"/>
    <line class="axis" x1="-310" y1="0" x2="310" y2="0"/><line class="axis" x1="0" y1="-310" x2="0" y2="310"/>
    <text class="north" x="0" y="-312">N</text>
    <g class="sweep"><path d="M0 0 L0 -${rad(50)} A${rad(50)} ${rad(50)} 0 0 1 ${(rad(50) * Math.sin(Math.PI / 4)).toFixed(1)} ${(-rad(50) * Math.cos(Math.PI / 4)).toFixed(1)} Z" fill="url(#sweepg)"/></g>
    ${rings.map((m, i) => `<circle class="ring${i % 2 ? ' dash' : ''}" r="${rad(m).toFixed(1)}" style="--d:${(i * 0.12).toFixed(2)}s"/>
      <text class="rlab" x="${(-rad(m) * 0.94 + 6).toFixed(1)}" y="${(rad(m) * 0.34 + 18).toFixed(1)}">${m} min</text>`).join('')}
    ${near.map(([p, m, how, deg], i) => { const [x, y] = pos(m, deg); return `<line class="ray" data-i="${i}" pathLength="1" x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('')}
    <circle class="pulse" r="9"/>
    <circle class="hotel" r="9"/>
    <text class="hlab" x="0" y="34">Hotel Bordo</text>
    ${near.map(([p, m, how, deg], i) => {
      const [x, y] = pos(m, deg), right = x > 150 ? false : x < -150 ? true : x >= 0;
      return `<g class="pt ${how === 'a pé' ? 'walk' : 'car'}" data-i="${i}" style="--d:${(0.5 + i * 0.1).toFixed(2)}s">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"/>
        <text x="${(x + (right ? 14 : -14)).toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="${right ? 'start' : 'end'}">${p}</text>
      </g>`;
    }).join('')}
    <g class="legend" style="--d:1.2s" transform="translate(-320 300)">
      <circle cx="6" cy="0" r="6" fill="#f2e9da"/><text x="20" y="5">a pé</text>
      <circle cx="86" cy="0" r="6" fill="#7b1e2e"/><text x="100" y="5">de carro</text>
    </g>`;

  const radar = $('#radar');
  let pinned = -1;
  const setOn = i => {
    radar.classList.toggle('has-on', i > -1);
    document.querySelectorAll('.radar .pt, .radar .ray, .nb').forEach(el => el.classList.toggle('on', +el.dataset.i === i));
  };
  document.querySelectorAll('.nb, .radar .pt').forEach(el => {
    const i = +el.dataset.i;
    el.addEventListener('pointerenter', () => setOn(i));
    el.addEventListener('pointerleave', () => setOn(pinned));
    el.addEventListener('focus', () => setOn(i));
    el.addEventListener('blur', () => setOn(pinned));
    el.addEventListener('click', () => { pinned = pinned === i ? -1 : i; setOn(pinned); });
  });

  /* Relógio de São Paulo */
  const spTime = $('#sp-time');
  const fmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });
  const tickClock = () => { spTime.textContent = fmt.format(new Date()); };
  tickClock();
  setInterval(tickClock, 15000);

  /* Cortinas dos quartos: abrem com o mouse; o clique deixa aberta até clicar de novo */
  document.querySelectorAll('.curtain').forEach(c => {
    const name = c.dataset.name;
    c.addEventListener('click', () => {
      const open = !c.classList.contains('open');
      c.classList.toggle('open', open);
      c.setAttribute('aria-pressed', open);
      c.setAttribute('aria-label', (open ? 'Fechar a cortina ' : 'Abrir a cortina ') + name);
      if (!open) c.classList.add('hold');
    });
    c.addEventListener('mouseleave', () => c.classList.remove('hold'));
  });

  /* Cabeçalho: ganha fundo bordô ao sair do hero */
  const top = $('#top');
  const links = [...document.querySelectorAll('#nav a')];
  const hero = $('#inicio');
  let ticking = false;
  const locPic = $('.loc-photo img');
  const pics = $('.about-pics'), picA = $('.pic-a'), picB = $('.pic-b');
  const exImgs = [...document.querySelectorAll('.ex-pic img')];
  const onScroll = () => {
    const y = window.scrollY;
    const pastHero = y > hero.offsetHeight - top.offsetHeight;
    top.classList.toggle('solid', pastHero);
    if (!pastHero) links.forEach(a => a.classList.remove('on'));
    if (pics && !reduce && innerWidth > 640) {
      const r = pics.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        picA.style.translate = `0 ${(p * 40).toFixed(1)}px`;
        picB.style.translate = `0 ${(p * -50).toFixed(1)}px`;
      }
    }
    /* Parallax das fotos de Experiências dentro da moldura */
    if (!reduce) exImgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
      img.style.translate = `0 ${(p * 6).toFixed(2)}%`;
    });
    if (locPic && !reduce) {
      const r = locPic.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const p = (innerHeight - r.top) / (innerHeight + r.height);
        locPic.style.transform = `translateY(${(-p * 23).toFixed(2)}%)`;
      }
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Menu no celular */
  const burger = $('#burger');
  const setMenu = open => {
    doc.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  burger.addEventListener('click', () => setMenu(!doc.classList.contains('menu-open')));
  document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* Link ativo no menu */
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting && top.classList.contains('solid')) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['hotel', 'quartos', 'experiencias', 'localizacao', 'reserva'].forEach(id => spy.observe(document.getElementById(id)));

  /* Título da seção "O hotel": palavras sobem de trás de uma máscara, linha por linha */
  document.querySelectorAll('.split').forEach(h => {
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = h.textContent.trim().split(/\s+/)
      .map(w => `<span class="w" aria-hidden="true"><span>${w}</span></span>`).join(' ');
  });
  const stagger = h => {
    const ws = [...h.querySelectorAll('.w')];
    const tops = [...new Set(ws.map(w => w.offsetTop))];
    ws.forEach(w => {
      const line = tops.indexOf(w.offsetTop);
      const pos = ws.filter(x => x.offsetTop === w.offsetTop).indexOf(w);
      w.firstChild.style.setProperty('--d', (line * 0.14 + pos * 0.03).toFixed(2) + 's');
    });
  };

  /* Números que contam até o valor */
  const count = dl => dl.querySelectorAll('dt[data-to]').forEach((dt, i) => {
    const to = +dt.dataset.to, from = +(dt.dataset.from || 0), suf = dt.dataset.suffix || '';
    if (reduce) return;
    dt.style.minWidth = dt.offsetWidth + 'px';
    const dur = 1600, t0 = performance.now() + i * 120;
    const tick = now => {
      const p = Math.min(Math.max((now - t0) / dur, 0), 1);
      const e = 1 - (1 - p) ** 3;
      dt.textContent = Math.round(from + (to - from) * e) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    dt.textContent = from + suf;
    requestAnimationFrame(tick);
    setTimeout(() => { dt.textContent = to + suf; }, dur + i * 120 + 300);
  });

  /* Revelação suave ao rolar */
  const revealer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (el.classList.contains('split')) stagger(el);
      if (el.classList.contains('facts')) count(el);
      el.classList.add('in');
      revealer.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  document.querySelectorAll('.rv, .split, .facts, .about-pics, .ex-pic, .radar').forEach(el => revealer ? revealer.observe(el) : el.classList.add('in'));

  /* Datas: hoje como mínimo, saída sempre depois da chegada */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };
  const today = iso(new Date());
  const pair = (a, b) => {
    a.min = today; b.min = addDays(today, 1);
    a.addEventListener('change', () => {
      if (!a.value) return;
      b.min = addDays(a.value, 1);
      if (!b.value || b.value <= a.value) b.value = addDays(a.value, 1);
    });
  };
  pair($('#b-in'), $('#b-out'));
  pair($('#f-in'), $('#f-out'));

  /* Barra do hero leva as datas para o formulário */
  $('#book').addEventListener('submit', e => {
    e.preventDefault();
    const set = (id, v) => { const el = $(id); el.value = v; el.dispatchEvent(new Event('change')); };
    if ($('#b-in').value) set('#f-in', $('#b-in').value);
    if ($('#b-out').value) set('#f-out', $('#b-out').value);
    set('#f-guests', $('#b-guests').value);
    $('#reserva').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => $('#f-name').focus({ preventScroll: true }), reduce ? 0 : 700);
  });

  /* Botão "Reservar" de cada quarto já escolhe a acomodação */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-room]');
    if (a) { $('#f-room').value = a.dataset.room; $('#f-room').dispatchEvent(new Event('change')); }
  });

  /* Formulário de reserva: monta o pedido e abre o e-mail do visitante */
  const HOTEL_MAIL = 'reservas@hotelbordo.com.br';
  const br = v => v ? v.split('-').reverse().join('/') : '';
  const pick = s => { const el = $(s); return el.options ? el.options[el.selectedIndex].text : el.value.trim(); };
  const form = $('#res-form');
  /* Resumo ao vivo: noites, hóspedes e acomodação */
  const sumBox = $('.res-sum'), sumMain = $('#sum-main'), sumSub = $('#sum-sub');
  const dia = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const noites = () => { const a = $('#f-in').value, b = $('#f-out').value; return a && b ? Math.round((Date.parse(b) - Date.parse(a)) / 864e5) : 0; };
  const resumo = () => {
    const n = noites(), g = +$('#f-guests').value, room = $('#f-room').value;
    let main, sub;
    if (n > 0) {
      main = `${n} ${n > 1 ? 'noites' : 'noite'} · ${g} ${g > 1 ? 'hóspedes' : 'hóspede'}`;
      sub = `${dia.format(Date.parse($('#f-in').value)).replace('.', '')} a ${dia.format(Date.parse($('#f-out').value)).replace('.', '')} · ${room || 'acomodação a combinar'}`;
    } else {
      main = 'Escolha as datas';
      sub = room ? `${room} · ${g} ${g > 1 ? 'hóspedes' : 'hóspede'}` : 'Chegada e saída para ver o resumo';
    }
    if (main === sumMain.textContent && sub === sumSub.textContent) return;
    sumMain.textContent = main; sumSub.textContent = sub;
    sumBox.classList.remove('pop'); void sumBox.offsetWidth; sumBox.classList.add('pop');
  };
  ['#f-in', '#f-out', '#f-guests', '#f-room'].forEach(s => { $(s).addEventListener('change', resumo); $(s).addEventListener('input', resumo); });
  const ok = $('#form-ok');
  const checks = [
    ['#f-name', v => v.trim().length > 2, 'Informe seu nome.'],
    ['#f-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), 'Confira o e-mail.'],
    ['#f-in', v => !!v, 'Escolha a data de chegada.'],
    ['#f-out', v => !!v && v > $('#f-in').value, 'A saída precisa ser depois da chegada.']
  ];
  const mark = (el, msg) => {
    const f = el.closest('.fld');
    f.classList.toggle('err', !!msg);
    let m = f.querySelector('.msg');
    if (msg && !m) { m = document.createElement('span'); m.className = 'msg'; f.append(m); }
    if (m) m.textContent = msg || '';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    checks.forEach(([s, test, msg]) => {
      const el = $(s);
      const bad = !test(el.value);
      mark(el, bad ? msg : '');
      if (bad && !first) first = el;
    });
    $('#form-sum').textContent = first ? 'Faltam alguns dados para enviarmos seu pedido.' : '';
    if (first) { first.focus(); return; }
    const linhas = [
      'Olá, gostaria de pedir uma reserva.',
      '',
      `Nome: ${pick('#f-name')}`,
      `E-mail: ${pick('#f-email')}`,
      pick('#f-phone') ? `Telefone: ${pick('#f-phone')}` : null,
      `Acomodação: ${pick('#f-room')}`,
      `Chegada: ${br($('#f-in').value)}`,
      `Saída: ${br($('#f-out').value)}`,
      `Hóspedes: ${pick('#f-guests')}`,
      `Noites: ${noites()}`,
      pick('#f-msg') ? `\nPedido especial: ${pick('#f-msg')}` : null
    ].filter(l => l !== null);
    const href = `mailto:${HOTEL_MAIL}?subject=${encodeURIComponent(`Pedido de reserva: ${br($('#f-in').value)} a ${br($('#f-out').value)}`)}&body=${encodeURIComponent(linhas.join('\n'))}`;
    $('#ok-mail').href = href;
    $('#ok-name').textContent = $('#f-name').value.trim().split(' ')[0];
    ok.hidden = false;
    $('#form-new').focus();
    window.location.href = href;
  });
  form.addEventListener('input', e => { if (e.target.closest('.fld.err')) mark(e.target, ''); });
  $('#form-new').addEventListener('click', () => { ok.hidden = true; $('#f-name').focus(); });

  /* Entrada do hero */
  const start = () => requestAnimationFrame(() => doc.classList.add('loaded'));
  const heroImg = $('.hero-img img');
  if (heroImg.complete) start(); else { heroImg.addEventListener('load', start); setTimeout(start, 1500); }
}
