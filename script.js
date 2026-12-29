console.log("JS connected!");

const projects = [
  { id: 1, title: "Капітальний ремонт трактора та навісного", tech: "Агротехніка / Гідравліка" },
  { id: 2, title: "Діагностика та ремонт авто", tech: "OBD2 / Електрика" },
  { id: 3, title: "Сервіс смартфонів, планшетів і ноутбуків", tech: "Пайка / Дисплеї" },
  { id: 4, title: "Оранка та підготовка до посівної", tech: "Землеробство / Плуг" }
];

function createProjectCard(project) {
  return `
    <article class="project-card">
      <h3>${project.title}</h3>
      <p>${project.tech}</p>
    </article>
  `;
}

const container = document.querySelector('#projects-container');

function renderProjects(list) {
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = '<p class="empty">Нічого не знайдено</p>';
    return;
  }

  container.innerHTML = list
    .map(project => createProjectCard(project))
    .join('');
}

renderProjects(projects);

const searchInput = document.querySelector('#search-input');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const value = searchInput.value.trim().toLowerCase();

    const filtered = projects.filter(project =>
      project.title.toLowerCase().includes(value) ||
      project.tech.toLowerCase().includes(value)
    );

    renderProjects(filtered);
  });
}

const themeBtn = document.querySelector('#theme-toggle');
const bodyElement = document.body;

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    bodyElement.classList.toggle('dark-theme');
  });
}

const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');

if (openBtn && closeBtn && modal) {
  openBtn.addEventListener('click', () => {
    modal.classList.add('is-open');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('is-open');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      modal.classList.remove('is-open');
    }
  });
}

const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#user-name');

if (form && nameInput) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (nameInput.value.trim().length < 2) {
      alert("Ім'я має містити щонайменше 2 символи");
    } else {
      alert("Форму відправлено!");
    }
  });
}