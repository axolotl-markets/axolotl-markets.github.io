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

// Keep the four section links useful before dedicated pages are available.
function openSection(hash) {
  const section = document.getElementById(hash.slice(1));
  if (section?.tagName === 'DETAILS') section.open = true;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('nav a').forEach(link =>
    link.addEventListener('click', () => openSection(link.hash))
  );
  window.addEventListener('hashchange', () => openSection(location.hash));
  openSection(location.hash);
  if (document.querySelector('[data-demo]')) setupDemo();
}
