document.getElementById('lang').addEventListener('click', () => {
  const l = document.documentElement.lang === 'tr' ? 'en' : 'tr'
  document.documentElement.lang = l
  try { localStorage.setItem('lang', l) } catch {}
})
