const state = {
  filter: 'All',
  lightboxProject: null,
  lightboxIndex: 0,
};

const categories = ['All', ...new Set(window.PROJECTS.map(project => project.category))];
const projectGrid = document.getElementById('project-grid');
const filterRow = document.getElementById('filter-row');
const heroMediaGrid = document.getElementById('hero-media-grid');
const year = document.getElementById('year');
const lightbox = document.getElementById('lightbox');
const lightboxStage = document.getElementById('lightbox-stage');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxThumbs = document.getElementById('lightbox-thumbs');

function initNav() {
  const button = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
}

function renderFilters() {
  filterRow.innerHTML = '';
  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = `filter-chip ${state.filter === category ? 'active' : ''}`;
    button.textContent = category;
    button.addEventListener('click', () => {
      state.filter = category;
      renderFilters();
      renderProjects();
    });
    filterRow.appendChild(button);
  });
}

function createMediaElement(item, className = '') {
  if (item.type === 'video') {
    const video = document.createElement('video');
    video.src = item.src;
    video.controls = true;
    video.playsInline = true;
    video.className = className;
    return video;
  }

  const image = document.createElement('img');
  image.src = item.src;
  image.alt = item.alt || '';
  image.loading = 'lazy';
  if (className) image.className = className;
  return image;
}

function renderHeroMedia() {
  heroMediaGrid.innerHTML = '';
  window.PROJECTS.slice(0, 4).forEach(project => {
    const tile = document.createElement('button');
    tile.className = 'media-tile';
    tile.type = 'button';
    tile.setAttribute('aria-label', `Open ${project.title} gallery`);
    tile.appendChild(createMediaElement(project.media[0]));
    tile.addEventListener('click', () => openLightbox(project.slug, 0));
    heroMediaGrid.appendChild(tile);
  });
}

function renderProjects() {
  const projects = state.filter === 'All'
    ? window.PROJECTS
    : window.PROJECTS.filter(project => project.category === state.filter);

  projectGrid.innerHTML = '';

  projects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const media = document.createElement('div');
    media.className = 'project-media';
    const badge = document.createElement('span');
    badge.className = 'project-media-badge';
    badge.textContent = project.badge;
    media.appendChild(badge);
    media.appendChild(createMediaElement(project.media[0]));

    const body = document.createElement('div');
    body.className = 'project-body';
    body.innerHTML = `
      <p class="project-meta">${project.category}</p>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
      <div class="project-actions">
        <button class="button button-primary" type="button">Open gallery</button>
        <button class="button button-link" type="button">View deliverables</button>
      </div>
    `;

    const [galleryButton, deliverablesButton] = body.querySelectorAll('button');
    galleryButton.addEventListener('click', () => openLightbox(project.slug, 0));
    deliverablesButton.addEventListener('click', () => {
      body.querySelector('.project-meta').textContent = `${project.category} · ${project.deliverables.join(' · ')}`;
    });

    card.append(media, body);
    projectGrid.appendChild(card);
  });
}

function openLightbox(slug, index) {
  state.lightboxProject = window.PROJECTS.find(project => project.slug === slug);
  state.lightboxIndex = index;
  renderLightbox();
  lightbox.showModal();
}

function renderLightbox() {
  const project = state.lightboxProject;
  if (!project) return;

  const active = project.media[state.lightboxIndex];
  lightboxTitle.textContent = project.title;
  lightboxCaption.textContent = active.caption;
  lightboxStage.innerHTML = '';
  lightboxStage.appendChild(createMediaElement(active));
  lightboxThumbs.innerHTML = '';

  project.media.forEach((item, idx) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Open ${project.title} media ${idx + 1}`);
    button.appendChild(createMediaElement(item));
    button.addEventListener('click', () => {
      state.lightboxIndex = idx;
      renderLightbox();
    });
    lightboxThumbs.appendChild(button);
  });
}

function initLightbox() {
  document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    const dialogDimensions = lightbox.getBoundingClientRect();
    const clickedOutside = (
      event.clientX < dialogDimensions.left ||
      event.clientX > dialogDimensions.right ||
      event.clientY < dialogDimensions.top ||
      event.clientY > dialogDimensions.bottom
    );
    if (clickedOutside) lightbox.close();
  });
}

function initContactForm() {
  const form = document.querySelector('.contact-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry: ${formData.get('project-type')}`);
    const body = encodeURIComponent(
      `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\nProject type: ${formData.get('project-type')}\n\n${formData.get('message')}`
    );
    window.location.href = `mailto:patrikvojtasuma@gmail.com?subject=${subject}&body=${body}`;
  });
}

function init() {
  year.textContent = new Date().getFullYear();
  initNav();
  renderFilters();
  renderHeroMedia();
  renderProjects();
  initLightbox();
  initContactForm();
}

init();
