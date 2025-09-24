function removeExistingBgClasses() {
  const classes = Array.from(document.body.classList);
  classes.forEach(c => { if (c.startsWith('bg--spider-')) document.body.classList.remove(c); });
}
function handleCardEnter() {
  this.classList.add('s-card--hovered');
  removeExistingBgClasses();
  const bgClass = `bg--${this.id}`; // e.g., bg--spider-man-01
  document.body.classList.add(bgClass);
}

function handleCardLeave() {
  this.classList.remove('s-card--hovered');
  removeExistingBgClasses();
}

function addEventListenersToCards() {
  const cardElements = document.getElementsByClassName('s-card');
  for (let index = 0; index < cardElements.length; index++) {
    const card = cardElements[index];
    card.addEventListener('mouseenter', handleCardEnter);
    card.addEventListener('mouseleave', handleCardLeave);
    card.addEventListener('focus', handleCardEnter);
    card.addEventListener('blur', handleCardLeave);
  }
}

function setCarouselIndex(index) {
  const carousel = document.querySelector('.s-cards-carousel');
  if (!carousel) return;
  const rotateYDeg = -120 * (index - 1);
  // Preserve the same translateZ used inline initially
  carousel.style.transform = `translateZ(-40vw) rotateY(${rotateYDeg}deg)`;
}

function updateActiveButton(nextBtn) {
  const current = document.querySelector('.s-controller__button--active');
  if (current) {
    current.classList.remove('s-controller__button--active');
    current.removeAttribute('aria-current');
  }
  if (nextBtn) {
    nextBtn.classList.add('s-controller__button--active');
    nextBtn.setAttribute('aria-current', 'true');
  }
}

function onControllerClick(e) {
  const target = e.target.closest('.s-controller__button');
  if (!target) return;
  const index = Number(target.getAttribute('data-index')) || 1;
  setCarouselIndex(index);
  updateActiveButton(target);
}

function onControllerKeydown(e) {
  const target = e.target.closest('.s-controller__button');
  if (!target) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const index = Number(target.getAttribute('data-index')) || 1;
    setCarouselIndex(index);
    updateActiveButton(target);
  }
}

function initCarouselControls() {
  const controller = document.querySelector('.s-controller');
  if (!controller) return;
  controller.addEventListener('click', onControllerClick);
  controller.addEventListener('keydown', onControllerKeydown);
}

document.addEventListener('DOMContentLoaded', function () {
  addEventListenersToCards();
  initCarouselControls();
});