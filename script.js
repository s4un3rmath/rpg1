const card = document.getElementById('characterCard');
const nameInput = document.getElementById('characterName');
const frontName = document.getElementById('frontName');
const toast = document.getElementById('toast');
let toastTimer;

function flipCard(showBack) {
  card.classList.toggle('is-flipped', showBack);
}

document.getElementById('flipToBack').addEventListener('click', () => flipCard(true));
document.getElementById('flipToFront').addEventListener('click', () => flipCard(false));

nameInput.addEventListener('input', () => {
  const name = nameInput.value.trim();
  frontName.textContent = name || 'Nome do personagem';
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelectorAll('.section-button').forEach(button => {
  button.addEventListener('click', () => {
    const section = button.dataset.section;
    const labels = {
      pericias: 'A seção de perícias será desenvolvida na próxima etapa.',
      status: 'A seção de status será desenvolvida na próxima etapa.',
      inventario: 'A seção de inventário será desenvolvida na próxima etapa.'
    };
    showToast(labels[section]);
  });
});

// Mantém os valores numéricos dos atributos em zero ou acima.
document.querySelectorAll('.attribute input').forEach(input => {
  input.addEventListener('change', () => {
    const value = Number.parseInt(input.value, 10);
    input.value = Number.isFinite(value) ? Math.max(0, value) : 1;
  });
});
