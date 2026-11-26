/* Waruru Prototype — Navigation */

function navigate(screenId) {
  document.querySelectorAll('.screen').forEach(el => {
    el.style.display = 'none';
  });
  const target = document.getElementById(screenId);
  if (target) {
    target.style.display = 'flex';
    target.scrollTop = 0;
  }
}

/* Tab bar active state */
document.querySelectorAll('.tab-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.tab-item').forEach(t => {
      t.querySelector('.tab-label')?.classList.remove('active');
    });
    item.querySelector('.tab-label')?.classList.add('active');
  });
});
