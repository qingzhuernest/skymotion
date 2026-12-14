/**
 * 行星伴月演示、行星位置与相关读数。
 */
/* Topocentric angular proximity, evaluated at the same physical instant. */
const companionPlanets = {
  Mercury: '水星',
  Venus: '金星',
  Mars: '火星',
  Jupiter: '木星',
  Saturn: '土星',
};
const companionIsEn = () =>
  (window.skyLanguage?.() || document.documentElement.lang || '')
    .toLowerCase()
    .startsWith('en');
const companionTr = (zh, en) => (companionIsEn() ? en : zh);
const companionPositionCache = new Map();
function companionSnapshot(
  date = state.date,
  time = state.time,
  planet = state.planet,
  lat = state.lat,
  lon = state.lon,
) {
  const key = [date, time, planet, lat, lon].join(':');
  if (companionPositionCache.has(key)) return companionPositionCache.get(key);
  const moon = skyRaw('Moon', time, date, lat, lon),
    body = skyRaw(planet, time, date, lat, lon),
    sun = skyRaw('Sun', time, date, lat, lon),
    separation = Math.acos(clamp(moon.x * body.x + moon.y * body.y + moon.z * body.z, -1, 1)) * deg;
  const result = { moon, planet: body, sun, separation, date, time, body: planet, lat, lon };
  if (companionPositionCache.size >= 64)
    companionPositionCache.delete(companionPositionCache.keys().next().value);
  companionPositionCache.set(key, result);
  return result;
}
function futureCompanionDates(date) {
  const dates = [],
    d = new Date(date + 'T12:00:00Z');
  for (let i = 0; i < 30; i++) {
    d.setUTCDate(d.getUTCDate() + 1);
    const next = d.toISOString().slice(0, 10);
    if (next > '2100-12-31') break;
    dates.push(next);
  }
  return dates;
}
function closestCompanionDay() {
  let best = null;
  const dates = futureCompanionDates(state.date);
  for (const date of dates) {
    const sample = companionSnapshot(date);
    if (!best || sample.separation < best.separation) best = sample;
  }
  return best
    ? { ...best, daysChecked: dates.length, fromDate: dates[0], toDate: dates[dates.length - 1] }
    : null;
}
function renderCompanion() {
  const moon = state.body === 'moon';
  $('companionModule').hidden = !moon;
  if (!moon) return;
  $('companionEnabled').checked = state.companion;
  $('companionEnabled').setAttribute('aria-expanded', String(state.companion));
  $('companionContent').hidden = !state.companion;
  if (!state.companion) return;
  window.SkyMaterial.setValue($('companionPlanet'), state.planet);
  const m = companionSnapshot(),
    name = companionPlanets[state.planet],
    atPole = Math.abs(state.lat) > 89.99999999;
  const observerDate = $('companionObserverDate'),
    observerTime = $('companionObserverTime'),
    observerLocation = $('companionObserverLocation'),
    clock = hhmm(state.time, true),
    location = coord(state.lat, 'lat') + ' / ' + coord(state.lon, 'lon');
  if (observerDate.textContent !== state.date) observerDate.textContent = state.date;
  if (observerDate.dateTime !== state.date) observerDate.dateTime = state.date;
  if (observerTime.textContent !== clock) observerTime.textContent = clock;
  if (observerLocation.textContent !== location) observerLocation.textContent = location;
  $('companionSeparation').textContent = m.separation.toFixed(2) + '°';
  $('companionProximity').textContent =
    m.separation <= 5 ? '在 5° 近距参考范围内' : '当前方向相距较远';
  $('companionPlanetLabel').textContent = name + '高度';
  for (const [prefix, p] of [
    ['companionMoon', m.moon],
    ['companionPlanet', m.planet],
  ]) {
    $(prefix + 'Altitude').textContent = p.alt.toFixed(1) + '°';
    $(prefix + 'Direction').textContent = atPole
      ? '极点方位不唯一'
      : Math.abs(p.alt) > 89.99
        ? companionTr('天顶附近方位不宜判读', 'Azimuth is unreliable near the zenith')
        : p.az.toFixed(1) + '° · ' + heading(p.az);
  }
  if (m.moon.alt <= 0 || m.planet.alt <= 0) {
    const below = [];
    if (m.moon.alt <= 0) below.push('月球');
    if (m.planet.alt <= 0) below.push(name);
    $('companionVisibility').textContent =
      document.documentElement.lang === 'en'
        ? below.map(name => window.skyTranslate(name)).join(' and ') +
          window.skyTranslate('位于地平线下方或地平线上，当前不能按无遮挡的地平线上方天体观测。')
        : below.join('和') + '位于地平线下方或地平线上，当前不能按无遮挡的地平线上方天体观测。';
  } else if (m.sun.alt >= 0)
    $('companionVisibility').textContent =
      '两者位于地平线上方，但太阳也在地平线上方；几何靠近不代表适合肉眼观测。';
  else
    $('companionVisibility').textContent =
      '两者位于地平线上方，太阳在地平线下；实际可见性还取决于暮光、月相、天气和地形。';
  $('companionFind').disabled = state.date === '2100-12-31';
  const r = state.companionSearchResult,
    match =
      r &&
      r.date === state.date &&
      r.time === state.time &&
      r.body === state.planet &&
      r.lat === state.lat &&
      r.lon === state.lon;
  const searchStatus = $('companionSearchStatus');
  if (searchStatus.dataset.i18nSkip === undefined) searchStatus.dataset.i18nSkip = '';
  searchStatus.textContent = match
    ? companionTr(
        '已选 ' +
          r.fromDate +
          ' 至 ' +
          r.toDate +
          ' 中，固定时刻角距最小的一天（' +
          r.separation.toFixed(2) +
          '°）；并非精确合相时刻。',
        'Selected the day with the smallest angular separation at this fixed time between ' +
          r.fromDate +
          ' and ' +
          r.toDate +
          ' (' +
          r.separation.toFixed(2) +
          '°); not the exact conjunction instant.',
      )
    : '';
}
function drawCompanionSky(m) {
  if (!canPaint($('companionSky'))) return;
  m = { ...m, moon: visualPosition('Moon', m.moon), planet: visualPosition(m.body, m.planet) };
  const { c, w, h } = resize($('companionSky')),
    left = 38,
    right = w - 18,
    top = 34,
    bottom = h - 34,
    center = m.moon.az,
    delta = ((m.planet.az - center + 540) % 360) - 180,
    local =
      m.separation <= 15 &&
      Math.abs(delta) < 60 &&
      Math.max(Math.abs(m.moon.alt), Math.abs(m.planet.alt)) < 75 &&
      Math.abs(state.lat) < 89.99,
    halfSpan = local ? Math.max(12, Math.abs(delta) * 1.5 + 2) : 180,
    low = local
      ? Math.max(-90, Math.floor(Math.min(m.moon.alt, m.planet.alt, 0) / 10) * 10 - 10)
      : -90,
    high = local
      ? Math.min(90, Math.ceil(Math.max(m.moon.alt, m.planet.alt, 0) / 10) * 10 + 10)
      : 90,
    view = easeCompanionView({ center, halfSpan, low, high }),
    xx = (az) =>
      left +
      ((((az - view.center + 540) % 360) - 180 + view.halfSpan) / (2 * view.halfSpan)) *
        (right - left),
    yy = (alt) => top + ((view.high - alt) / (view.high - view.low)) * (bottom - top);
  c.fillStyle = '#263e3b66';
  c.fillRect(left, yy(0), right - left, bottom - yy(0));
  const step = local ? 10 : 45;
  for (let alt = low; alt <= high; alt += step) {
    poly(
      c,
      [
        { x: left, y: yy(alt) },
        { x: right, y: yy(alt) },
      ],
      alt === 0 ? '#819ab6' : '#506b8738',
      alt === 0 ? 1.4 : 1,
      alt === 0 ? [4, 4] : [],
    );
    text(c, alt + '°', left - 6, yy(alt), '#a4bad0', 11, 'right');
  }
  for (let i = 0; i <= 4; i++) {
    const az = (view.center - view.halfSpan + (i * view.halfSpan) / 2 + 360) % 360,
      x = left + (i / 4) * (right - left);
    poly(
      c,
      [
        { x, y: top },
        { x, y: bottom },
      ],
      '#506b8738',
    );
    text(
      c,
      Math.abs(state.lat) > 89.99999999
        ? az.toFixed(0) + companionTr('°参考', '° ref')
        : heading(az) + ' ' + az.toFixed(0) + '°',
      x,
      h - 13,
      '#a4bad0',
      11,
      i === 0 ? 'left' : i === 4 ? 'right' : 'center',
    );
  }
  const moon = { x: xx(m.moon.az), y: yy(m.moon.alt) },
    planet = { x: xx(m.planet.az), y: yy(m.planet.alt) };
  poly(c, [moon, planet], '#b7c6da99', 1, [4, 4]);
  c.globalAlpha = m.moon.alt <= 0 ? 0.4 : 1;
  c.fillStyle = '#b4cff5';
  c.beginPath();
  c.arc(moon.x, moon.y, 3.5, 0, Math.PI * 2);
  c.fill();
  c.globalAlpha = 1;
  const moonLabelY = moon.y < top + 30 ? moon.y + 25 : moon.y - 23;
  text(c, '月球', moon.x, moonLabelY, '#d4e6ff', 12);
  c.globalAlpha = m.planet.alt <= 0 ? 0.4 : 1;
  c.fillStyle = '#ffca7a';
  c.beginPath();
  c.arc(planet.x, planet.y, 3.5, 0, Math.PI * 2);
  c.fill();
  c.globalAlpha = 1;
  const close = Math.hypot(planet.x - moon.x, planet.y - moon.y) < 48,
    labelY = close
      ? moonLabelY > moon.y
        ? planet.y - 23
        : planet.y + 29
      : planet.y > bottom - 30
        ? planet.y - 23
        : planet.y + 23,
    px = clamp(planet.x + (close ? 30 : 0), left + 20, right - 20);
  text(c, companionPlanets[state.planet], px, clamp(labelY, top + 6, bottom - 5), '#ffdb9e', 12);
  text(
    c,
    local
      ? companionTr(
          '局部放大 · 以月球方位为中心 · 地平线 0°',
          'Local zoom · Centered on Moon azimuth · Horizon 0°',
        )
      : companionTr(
          '方位展开 · 以月球方位为中心 · 地平线 0°',
          'Azimuth view · Centered on Moon azimuth · Horizon 0°',
        ),
    left,
    14,
    '#a4bad0',
    11,
    'left',
  );
  const skyCanvas = $('companionSky');
  if (skyCanvas.dataset.i18nSkip === undefined) skyCanvas.dataset.i18nSkip = '';
  skyCanvas.setAttribute(
    'aria-label',
    companionTr(
      '月球与' +
        companionPlanets[state.planet] +
        '的方位高度展开图，角距 ' +
        m.separation.toFixed(2) +
        ' 度',
      'Moon and ' +
        state.planet +
        ' azimuth–altitude diagram, angular separation ' +
        m.separation.toFixed(2) +
        '°',
    ),
  );
  window.SkyDiagramTools?.paint('companion',{type:'companion',canvas:$('companionSky'),c,w,h,body:state.body,date:state.date,time:state.time,lat:state.lat,lon:state.lon,clip:[left,top,right-left,bottom-top],project:q=>({x:xx(q.az),y:yy(q.alt),wrap:((q.az-view.center+540)%360)-180}),sample:(date,time)=>companionSnapshot(date,time,state.planet,state.lat,state.lon),trail:o=>SkyDiagramSampling.memo(JSON.stringify(['companion-trail',o.date,o.time,o.hours,o.step,state.planet,state.lat,state.lon]),()=>{const values=[];for(let h=-o.hours;h<=o.hours+.0001;h+=o.step)values.push(companionSnapshot(o.date,o.time+h*60,state.planet,state.lat,state.lon));return values;})});

}
function initCompanion() {
  $('companionEnabled').onchange = (e) => {
    state.companion = e.target.checked;
    schedule();
  };
  $('companionPlanet').onchange = (e) => {
    if (!companionPlanets[e.target.value]) return;
    stop();
    state.planet = e.target.value;
    state.companionSearchResult = null;
    schedule();
  };
  $('companionFind').onclick = () => {
    stop();
    const result = closestCompanionDay();
    if (!result) return;
    setDate(result.date);
    state.companionSearchResult = result;
    schedule();
  };
  document.addEventListener('skymotion:language', () => {
    renderCompanion();
    if (state.body === 'moon' && state.companion) drawCompanionSky(companionSnapshot());
  });
}
