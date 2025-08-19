// Mobile nav
const toggle = document.querySelector('.nav__toggle');
const links = document.querySelector('.nav__links');
if (toggle) {
  toggle.addEventListener('click', () => links.classList.toggle('show'));
}

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle (dark <-> light)
const btn = document.getElementById('themeToggle');
let light = false;
if (btn) {
  btn.addEventListener('click', () => {
    light = !light;
    document.documentElement.style.setProperty('--bg', light ? '#f7f8fb' : '#0b0d12');
    document.documentElement.style.setProperty('--panel', light ? '#ffffff' : '#12151d');
    document.documentElement.style.setProperty('--text', light ? '#0b0d12' : '#e7e9ee');
    document.documentElement.style.setProperty('--muted', light ? '#4b5566' : '#a5adbd');
    document.documentElement.style.setProperty('--card', light ? '#ffffff' : '#161a23');
    document.documentElement.style.setProperty('--tile', light ? '#ffffff' : '#151926');
    document.documentElement.style.setProperty('--border', light ? '#d9deea' : '#22283a');
  });
}
