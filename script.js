document.querySelectorAll('.value').forEach(el => {
    el.addEventListener('click', () => {
      navigator.clipboard.writeText(el.innerText);
      el.style.opacity = '0.6';
      setTimeout(() => el.style.opacity = '1', 500);
    });
  });