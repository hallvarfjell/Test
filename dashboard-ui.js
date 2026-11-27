// dashboard-ui.js - INTZ v11.3.0 compact dashboard layout.
(() => {
  const $ = id => document.getElementById(id);
  let previousContext = '–';
  let lastCurrentContext = '';

  function text(id) { return ($(id)?.textContent || '').trim(); }

  function buildDashboard() {
    const dashboardView = document.querySelector('[data-view="dashboard"]');
    const oldLayout = dashboardView?.querySelector('.layout');
    const oldLeft = dashboardView?.querySelector('.leftcol');
    const oldRight = dashboardView?.querySelector('.rightcol');
    const metrics = $('dashboard');
    const workout = dashboardView?.querySelector('.workout-panel');
    const speedGrade = $('speed-grade-card');
    const graph = $('graph-card');
    const status = $('status-card');
    if (!dashboardView || !oldLayout || !oldLeft || !oldRight || !metrics || !workout || !speedGrade || !graph || !status) return;
    if (dashboardView.dataset.compactUi === '1') return;
    dashboardView.dataset.compactUi = '1';

    oldLayout.classList.add('dashboard-layout-v113');
    oldLeft.classList.add('dashboard-left-v113');
    oldRight.classList.add('dashboard-right-v113');
    metrics.classList.add('metrics-v113');
    workout.classList.add('workout-v113');
    speedGrade.classList.add('speed-grade-v113');
    graph.classList.add('graph-v113');
    status.classList.add('status-v113');

    rebuildMetrics(metrics);
    rebuildWorkout(workout);
    rebuildSpeedGrade(speedGrade);
    rebuildGraphHeader(graph);
    rebuildStatus(status);
    ensureVersion();
    refreshDashboardUi();
  }

  function rebuildMetrics(card) {
    const pulse = $('pulse'), watt = $('watt'), slope = $('slope');
    const rpeDec = $('rpe-dec'), rpeInput = $('rpe-now'), rpeInc = $('rpe-inc'), rpeLabel = $('rpe-label');
    if (!pulse || !watt || !slope || !rpeDec || !rpeInput || !rpeInc) return;
    card.replaceChildren();
    const kpis = document.createElement('div');
    kpis.className = 'kpi-grid-v113';
    kpis.innerHTML = `
      <div class="kpi-v113 kpi-hr"><div class="kpi-label">PULS</div><div class="kpi-value-slot" id="pulse-slot-v113"></div><div class="kpi-unit">bpm</div></div>
      <div class="kpi-v113 kpi-watt"><div class="kpi-label">WATT</div><div class="kpi-value-slot" id="watt-slot-v113"></div><div class="kpi-unit">W · estimert</div></div>
      <div class="kpi-v113 kpi-slope"><div class="kpi-label">SLOPE</div><div class="kpi-value-slot" id="slope-slot-v113"></div><div class="kpi-unit">bpm/min</div></div>`;
    card.appendChild(kpis);
    $('pulse-slot-v113').appendChild(pulse);
    $('watt-slot-v113').appendChild(watt);
    $('slope-slot-v113').appendChild(slope);

    const rpe = document.createElement('div');
    rpe.className = 'rpe-row-v113';
    const label = document.createElement('div');
    label.className = 'rpe-title-v113';
    label.textContent = 'RPE';
    const desc = document.createElement('div');
    desc.id = 'rpe-desc-v113';
    desc.className = 'rpe-desc-v113';
    rpe.append(label, rpeDec);
    const valueWrap = document.createElement('div');
    valueWrap.className = 'rpe-value-wrap-v113';
    valueWrap.append(rpeInput, desc);
    rpe.append(valueWrap, rpeInc);
    card.appendChild(rpe);
    if (rpeLabel) rpeLabel.hidden = true;
  }

  function rebuildWorkout(card) {
    const header = card.querySelector('.workout-header');
    const now = card.querySelector('.nowplaying');
    const controls = card.querySelector('.workout-controls');
    if (!header || !now || !controls) return;
    const current = $('current-step-name'), timer = $('timer'), next1 = $('next1'), next2 = $('next2'), progressbar = $('progressbar');
    card.replaceChildren(header);

    const position = document.createElement('div');
    position.className = 'position-row-v113';
    position.innerHTML = '<span id="series-position-v113">SERIE – / –</span><span id="drag-position-v113">DRAG – / –</span>';

    const timerBox = document.createElement('div');
    timerBox.className = 'timer-box-v113';
    const phaseCaption = document.createElement('div');
    phaseCaption.id = 'phase-caption-v113';
    phaseCaption.className = 'phase-caption-v113';
    phaseCaption.textContent = 'Ingen økt valgt';
    const timerCaption = document.createElement('div');
    timerCaption.id = 'timer-caption-v113';
    timerCaption.className = 'timer-caption-v113';
    timerCaption.textContent = 'gjenstår';
    timerBox.append(timer, timerCaption);
    current.hidden = true;

    const context = document.createElement('div');
    context.className = 'context-grid-v113';
    context.innerHTML = `
      <div class="context-tile-v113"><span>FORRIGE</span><strong id="previous-step-v113">–</strong><small id="previous-time-v113">–</small></div>
      <div class="context-tile-v113 active"><span>NÅ</span><strong id="current-step-v113">–</strong><small id="current-time-v113">–</small></div>
      <div class="context-tile-v113"><span>NESTE</span><strong id="next-step-v113">–</strong><small id="next-time-v113">–</small></div>`;

    const strip = document.createElement('div');
    strip.id = 'interval-strip-v113';
    strip.className = 'interval-strip-v113';

    card.append(position, phaseCaption, timerBox, context, strip, progressbar, controls);
    next1.hidden = true;
    next2.hidden = true;

    controls.className = 'workout-controls workout-controls-v113';
    const start = $('btn-start-pause'), back = $('btn-skip-back'), forward = $('btn-skip-fwd'), save = $('btn-stop-save'), discard = $('btn-discard');
    if (back) back.title = 'Forrige trinn';
    if (forward) forward.title = 'Neste trinn';
    if (save) { save.title = 'Avslutt og lagre'; save.innerHTML = '<i class="ph-stop-circle"></i><span>Avslutt</span>'; }
    if (discard) discard.classList.add('discard-v113');
    if (start) start.classList.add('start-v113');
  }

  function rebuildSpeedGrade(card) {
    const grid = card.querySelector('.sg-grid');
    if (!grid) return;
    const rows = [...grid.querySelectorAll('.sg-row')];
    const quick = grid.querySelector('.quickrow');
    grid.className = 'sg-grid sg-grid-v113';
    rows.forEach((row, i) => row.classList.add(i === 0 ? 'speed-control-v113' : 'grade-control-v113'));
    if (quick) {
      quick.className = 'quickrow quickrow-v113';
      const speedButtons = [...quick.querySelectorAll('.speed-btn')];
      const gradeButtons = [...quick.querySelectorAll('.grade-btn')];
      const left = document.createElement('div'), right = document.createElement('div');
      left.className = right.className = 'quick-group-v113';
      speedButtons.forEach(b => left.appendChild(b));
      gradeButtons.forEach(b => right.appendChild(b));
      quick.replaceChildren(left, right);
    }
  }

  function rebuildGraphHeader(card) {
    const header = card.firstElementChild;
    if (header) header.classList.add('graph-toolbar-v113');
    const wrap = card.querySelector('.graphwrap');
    if (wrap) wrap.classList.add('graphwrap-v113');
    if (!card.querySelector('.graph-legend-v113')) {
      const legend = document.createElement('div');
      legend.className = 'graph-legend-v113';
      legend.innerHTML = '<span class="legend-hr">— Puls</span><span class="legend-watt">— Watt</span><span class="legend-ghost">- - Ghost · snitt av valgte økter</span>';
      card.appendChild(legend);
    }
  }

  function rebuildStatus(card) {
    const grid = card.querySelector('.statusgrid');
    if (!grid) return;
    card.querySelector('h3')?.remove();
    grid.className = 'statusgrid statusgrid-v113';
    const cells = [...grid.children];
    const byId = id => cells.find(c => c.querySelector('#'+id));
    const ordered = [byId('st-elapsed'),byId('st-remaining'),byId('st-dist'),byId('st-tss'),byId('st-elev')].filter(Boolean);
    const last = byId('st-last');
    grid.replaceChildren(...ordered);
    if (last) {
      last.classList.add('last-drag-v113');
      card.appendChild(last);
      const label = last.querySelector('.small');
      if (label) label.textContent = 'SISTE DRAG';
    }
  }

  function splitStep(raw) {
    const clean = String(raw || '').replace(/^Neste:\s*/,'').replace(/^Deretter:\s*/,'').trim();
    const duration = clean.match(/(\d+:\d{2})(?!.*\d+:\d{2})/)?.[1] || '–';
    let type = clean.split('–')[0].trim() || '–';
    type = type.replace('Serie–pause','Seriepause').replace('Nedjogg','Nedjogg').replace('Oppvarming','Oppvarming');
    const series = clean.match(/(?:serie|s)\s*(\d+)(?:\/(\d+))?/i);
    const rep = clean.match(/(?:rep|drag)\s*(\d+)(?:\/(\d+))?/i);
    return {clean,type,duration,series,rep};
  }

  function refreshDashboardUi() {
    const currentRaw = text('current-step-name');
    const current = splitStep(currentRaw);
    const next = splitStep(text('next1'));
    if (currentRaw && currentRaw !== lastCurrentContext) {
      if (lastCurrentContext) previousContext = lastCurrentContext;
      lastCurrentContext = currentRaw;
    }
    const previous = splitStep(previousContext);
    const phase = $('phase-caption-v113');
    if (phase) phase.textContent = currentRaw || 'Ingen økt valgt';
    setText('current-step-v113', current.type);
    setText('current-time-v113', current.duration);
    setText('next-step-v113', next.type);
    setText('next-time-v113', next.duration);
    setText('previous-step-v113', previous.type);
    setText('previous-time-v113', previous.duration);
    const seriesNow = current.series?.[1] || (current.type === 'Oppvarming' ? '–' : '1');
    const seriesTotal = current.series?.[2] || inferSeriesTotal(currentRaw) || '–';
    const repNow = current.rep?.[1] || inferRep(currentRaw) || '–';
    const repTotal = current.rep?.[2] || inferRepTotal(currentRaw) || '–';
    setText('series-position-v113', `SERIE ${seriesNow} / ${seriesTotal}`);
    setText('drag-position-v113', `DRAG ${repNow} / ${repTotal}`);
    const caption = $('timer-caption-v113');
    if (caption) caption.textContent = current.duration !== '–' ? `gjenstår av ${current.duration}` : 'gjenstår';
    updateRpeDescription();
    renderIntervalStrip(Number(seriesNow), Number(seriesTotal), Number(repNow), Number(repTotal));
    updateLastDragText();
    normalizeSlope();
  }

  function inferSeriesTotal(raw) { return raw.match(/serie\s*\d+\/(\d+)/i)?.[1]; }
  function inferRep(raw) { return raw.match(/rep\s*(\d+)/i)?.[1]; }
  function inferRepTotal(raw) { return raw.match(/rep\s*\d+\/(\d+)/i)?.[1]; }
  function setText(id,value){ const e=$(id); if(e)e.textContent=value; }

  function renderIntervalStrip(seriesNow, seriesTotal, repNow, repTotal) {
    const target = $('interval-strip-v113');
    if (!target) return;
    if (![seriesNow,seriesTotal,repNow,repTotal].every(Number.isFinite) || seriesTotal < 1 || repTotal < 1) {
      target.innerHTML = '<div class="strip-empty-v113">Oppvarming / nedjogg</div>';
      return;
    }
    let html = '';
    for (let s=1;s<=Math.min(seriesTotal,5);s++) {
      html += `<div class="strip-row-v113"><b>Serie ${s}</b><div class="strip-items-v113">`;
      for (let r=1;r<=Math.min(repTotal,12);r++) {
        const done = s < seriesNow || (s === seriesNow && r < repNow);
        const active = s === seriesNow && r === repNow;
        html += `<span class="strip-work-v113 ${done?'done':''} ${active?'active':''}">${r}</span>`;
        if (r < repTotal) html += '<i class="strip-rest-v113"></i>';
      }
      html += '</div></div>';
    }
    html += '<div class="strip-legend-v113">Grønn: ferdig · Blå: aktiv</div>';
    target.innerHTML = html;
  }

  function updateRpeDescription() {
    const value = Number($('rpe-now')?.value || 0);
    const map = ['–','Ingen anstrengelse','Svært lett','Lett','Moderat','Kontrollert hard','Moderat hard','Hard','Svært hard','Nesten maksimal','Maksimal'];
    setText('rpe-desc-v113', map[Math.max(0,Math.min(10,Math.round(value)))]);
  }

  function normalizeSlope(){
    const slope=$('slope'); if(!slope)return;
    const n=Number(slope.textContent);
    if(Number.isFinite(n)) slope.textContent=(n>0?'+':'')+n.toFixed(1);
  }

  function updateLastDragText(){
    const st=$('st-last'); if(!st)return;
    const base=st.textContent.split('·').slice(0,2).join('·').trim();
    const grade=Number($('manual-grade')?.value||0).toFixed(1)+' %';
    const watt=text('watt');
    const slope=text('slope');
    st.textContent=`${base} · ${grade} · ${watt} W · ${slope} bpm/min`;
  }

  function ensureVersion(){
    document.title='INTZ v11.3.0 – Kompakt hovedside';
  }

  document.addEventListener('DOMContentLoaded',()=>{
    buildDashboard();
    setInterval(refreshDashboardUi,500);
  });
  addEventListener('intz:viewchange',e=>{if(e.detail?.view==='dashboard')setTimeout(buildDashboard,0)});
})();
