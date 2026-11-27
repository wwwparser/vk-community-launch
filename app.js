const steps = [...document.querySelectorAll('[data-step]')];
const progress = document.querySelector('#progress-bar');
const status = document.querySelector('#progress-text');
const storageKey = 'vk-community-launch-progress-v1';

function updateProgress() {
  const checked = steps.filter(step => step.checked);
  progress.value = checked.length;
  status.textContent = `Выполнено ${checked.length} из ${steps.length} шагов`;
  return checked.map(step => step.name);
}

function showStorageMessage() {
  document.querySelector('.progress .subtle').textContent =
    'Браузер не разрешил сохранить галочки. Отметки доступны до закрытия страницы.';
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (Array.isArray(saved)) {
    steps.forEach(step => { step.checked = saved.includes(step.name); });
  }
} catch {
  showStorageMessage();
}
updateProgress();

steps.forEach(step => {
  step.addEventListener('change', () => {
    const checked = updateProgress();
    try {
      localStorage.setItem(storageKey, JSON.stringify(checked));
    } catch {
      showStorageMessage();
    }
  });
});
