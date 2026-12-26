{
  const q = (s, g = document) => [...g.querySelectorAll(s)];
  const bat = () => {
    const nut = q('.loc button'), hang = q('.muc-luc li'), dem = document.querySelector('.dem');
    const loc = (n) => {
      let c = 0;
      for (const h of hang) { h.hidden = n !== 'tat-ca' && h.dataset.nhom !== n; if (!h.hidden) c++; }
      for (const b of nut) b.setAttribute('aria-pressed', b.dataset.loc === n);
      dem.textContent = dem.dataset.mau.replace('{n}', c).replace('{t}', hang.length);
    };
    for (const b of nut) b.onclick = () => loc(b.dataset.loc);
    // Bấm gáy sách khi đang lọc: bỏ lọc để tựa sách luôn hiện ra
    for (const g of q('.gay')) g.addEventListener('click', () => loc('tat-ca'));
    const chep = document.querySelector('#chep');
    chep.onclick = async () => {
      const cu = chep.dataset.nhan;
      try { await navigator.clipboard.writeText(chep.dataset.thu); chep.textContent = chep.dataset.xong; }
      catch { chep.textContent = chep.dataset.loi; }
      setTimeout(() => { chep.textContent = cu; }, 2600);
    };
    const m = document.querySelector('header details');
    for (const a of q('a', m)) a.addEventListener('click', () => { m.open = false; });
    m.addEventListener('keydown', (e) => { if (e.key === 'Escape') { m.open = false; m.firstElementChild.focus(); } });
  };
  document.addEventListener('click', (e) => { const m = document.querySelector('header details[open]'); if (m && !m.contains(e.target)) m.open = false; });
  bat();
  window.batTrang = bat;
}
