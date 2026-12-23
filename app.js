const themes = [
  ['Soft Peach', '#f5eee7', '#fffaf5', '#e87355', '#2f302b', '#f3d5c5', 'Warm & welcoming'],
  ['Midnight', '#161b28', '#222a3a', '#a5b4fc', '#eff1fa', '#35405b', 'Calm after dark'],
  ['Matcha', '#edf0e6', '#fbfcf7', '#738e5a', '#26382b', '#d7e3c9', 'Fresh & grounded'],
  ['Lavender Haze', '#f0edf7', '#fcfaff', '#9678c2', '#332b43', '#e4daf2', 'Softly imaginative'],
  ['Ocean Air', '#e9f3f4', '#f8ffff', '#398c9c', '#19383d', '#cce8e9', 'Clear & collected'],
  ['Sunshine', '#f8f1dc', '#fffdf4', '#d79b29', '#3e3522', '#f6e5ad', 'Bright side up'],
  ['Rose Garden', '#f8ebee', '#fffafb', '#d77a92', '#49303a', '#f2d4dc', 'A little romantic'],
  ['Graphite', '#e9e9e7', '#fafaf8', '#414440', '#262824', '#d7dad3', 'Simply considered'],
  ['Electric Blue', '#e9efff', '#fbfcff', '#345ff3', '#192653', '#d9e3ff', 'Bold & focused'],
  ['Terracotta', '#f3e9e2', '#fffaf5', '#b55d42', '#42312a', '#ead0c0', 'Earthy & expressive'],
  ['Pistachio', '#eff4d9', '#fbfdec', '#799332', '#35401c', '#dfeab4', 'Playfully natural'],
  ['Cherry Pop', '#fff0ee', '#fffaf9', '#e13c4d', '#4b2529', '#ffd8d4', 'A little extra'],
  ['Deep Forest', '#172820', '#213b2e', '#a8d6a2', '#eff8ed', '#355b43', 'Into the woods'],
  ['Cobalt Night', '#121b39', '#1c2a50', '#83a6ff', '#f0f4ff', '#304579', 'A brighter night'],
  ['Cotton Candy', '#f9eafa', '#fffaff', '#d063bd', '#492b4b', '#f1d4ed', 'Sweet & spirited'],
  ['Sandstone', '#f0ede4', '#fcfaf4', '#9b8666', '#39342b', '#e4ddce', 'Quietly classic'],
  ['Retro Mint', '#e3f5ed', '#f8fffb', '#2d9e7c', '#24433b', '#c5edda', 'A little nostalgic'],
  ['Plum', '#2a1d2d', '#3a293d', '#e2a7d3', '#fff1fa', '#5b3b58', 'Rich & mysterious'],
  ['Tangerine', '#fff0df', '#fffbf5', '#ef812e', '#493122', '#ffddbc', 'Full of energy'],
  ['Cloud', '#edf1f5', '#ffffff', '#738da5', '#2c3945', '#dce7ef', 'Light as air']
];
const nav = document.querySelector('#themes');
const root = document.documentElement;
const colorScheme = matchMedia('(prefers-color-scheme: dark)');
const modeInput = document.querySelector('#mode');
const validModes = ['auto', 'light', 'dark'];
modeInput.value = validModes.includes(localStorage.getItem('appearance')) ? localStorage.getItem('appearance') : 'auto';
const saved = localStorage.getItem('theme');
let selected = saved === null || saved === 'automatic' ? 0 : Number(saved);
if (!Number.isInteger(selected) || selected < 0 || selected >= themes.length) selected = 0;
function render() {
  const dark = modeInput.value === 'dark' || (modeInput.value === 'auto' && colorScheme.matches);
  const accent = themes[selected][3];
  const colors = {
    bg: dark ? '#171719' : '#f6f6f6',
    surface: dark ? '#222225' : '#ffffff',
    text: dark ? '#f2f2f2' : '#242424',
    accent,
    soft: `color-mix(in srgb, ${accent} ${dark ? 25 : 15}%, ${dark ? '#222225' : '#ffffff'})`,
    'button-text': dark ? '#101010' : '#ffffff'
  };
  root.style.colorScheme = dark ? 'dark' : 'light';
  Object.entries(colors).forEach(([key, value]) => root.style.setProperty(`--${key}`, value));
  document.querySelectorAll('.theme-option').forEach(button => {
    const active = Number(button.dataset.index) === selected;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  localStorage.setItem('theme', selected);
}
function addTheme(name, accent, index) {
  const button = document.createElement('button');
  button.className = 'theme-option';
  button.dataset.index = index;
  const swatch = document.createElement('span');
  swatch.className = 'swatch';
  swatch.style.setProperty('--swatch', accent);
  button.append(swatch, document.createTextNode(name));
  button.addEventListener('click', () => { selected = index; render(); });
  nav.append(button);
}
themes.forEach((theme, index) => addTheme(theme[0], theme[3], index));
modeInput.addEventListener('change', () => { localStorage.setItem('appearance', modeInput.value); render(); });
colorScheme.addEventListener('change', () => { if (modeInput.value === 'auto') render(); });
render();
