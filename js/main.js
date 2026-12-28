// The coefficients count ways to get k Yes outcomes from eight trials.
function distribution(p) {
  return [1, 8, 28, 56, 70, 56, 28, 8, 1].map(
    (ways, k) => ways * p ** k * (1 - p) ** (8 - k)
  );
}

function setupDemo() {
  const bins = document.querySelector('#bars');
  const slider = document.querySelector('#odds');
  const fills = Array.from({ length: 9 }, (_, k) => {
    const bin = document.createElement('div');
    bin.className = 'bin';
    bin.innerHTML = '<div class="track"><div class="fill"></div></div>' + k;
    bins.append(bin);
    return bin.querySelector('.fill');
  });

  function update() {
    const chances = distribution(slider.valueAsNumber / 100);
    const peak = Math.max(...chances);
    const modes = [];
    chances.forEach((chance, k) => {
      const percent = (100 * chance).toFixed(1) + '%';
      fills[k].style.height = (100 * chance / peak) + '%';
      const bin = fills[k].parentElement.parentElement;
      bin.title = k + ' Yes outcomes: ' + percent;
      bin.setAttribute('role', 'img');
      bin.setAttribute('aria-label', bin.title);
      if (Math.abs(chance - peak) < 1e-12) modes.push(k);
    });
    slider.setAttribute('aria-valuetext', slider.value + '%');
    document.querySelector('#value').value = slider.value + '%';
    document.querySelector('#summary').textContent =
      'Most likely Yes count: ' + modes.join(' or ') + ' of 8 (' +
      (100 * peak).toFixed(1) + '% probability).';
  }

  slider.addEventListener('input', update);
  update();
  document.querySelector('#fallback').hidden = true;
  bins.hidden = false;
  document.querySelector('#controls').hidden = false;
}

function setupMenu() {
  const button = document.querySelector('header button');
  const mobile = window.matchMedia('(max-width: 800px)');
  function toggle(open) {
    button.hidden = !mobile.matches;
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  }
  toggle(false);
  mobile.addEventListener('change', () => toggle(false));
  button.addEventListener('click', () => toggle(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      toggle(false);
      button.focus();
    }
  });
  window.addEventListener('pageshow', () => toggle(false));
}

if (typeof document !== 'undefined') {
  if (document.querySelector('header button')) setupMenu();
  if (document.querySelector('[data-demo]')) setupDemo();
}

function setupSky(sky) {
  const svg = sky.querySelector('svg');
  const button = sky.querySelector('button');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const points = [[89,78],[78,184],[185,147],[185,222],[258,106],[258,168],[258,199],[258,260],[326,67],[326,99],[326,129],[326,158],[326,179],[326,209],[326,237],[326,262],[326,291],[497,174],[593,140],[993,100],[1624,96],[1740,174],[1845,67],[1845,99],[1845,129],[1845,158],[1845,179],[1845,209],[1845,237],[1845,262],[1845,291],[1913,106],[1913,167],[1913,199],[1913,260],[1986,147],[1986,222],[2094,184],[2087,78],[1958,388]];
  points.forEach(([x,y],i) => {
    const dot = document.createElementNS('http://www.w3.org/2000/svg','circle');
    dot.setAttribute('cx',x);
    dot.setAttribute('cy',y);
    dot.setAttribute('r',i % 3 ? 3.1 : 2.6);
    dot.style.animationDuration = (5 + (i * 7 % 13) * .38) + 's';
    dot.style.animationDelay = -(i * 2.37 % 9) + 's';
    svg.append(dot);
  });
  function pause(still) {
    sky.classList.toggle('twinkle', !still);
    button.title = still ? 'Play stars' : 'Pause stars';
    button.setAttribute('aria-label', button.title);
    button.textContent = still ? '▶' : 'Ⅱ';
  }
  pause(media.matches);
  button.hidden = false;
  button.onclick = () => pause(sky.classList.contains('twinkle'));
  media.onchange = event => pause(event.matches);
}
if (typeof document !== 'undefined' && document.querySelector('.sky')) setupSky(document.querySelector('.sky'));
