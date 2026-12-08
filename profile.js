// Lightweight active section indicator for the sticky homepage navigation.
const navLinks = Array.from(document.querySelectorAll('.page-home .site-nav-link[href^="#"]'));
if (navLinks.length > 0 && 'IntersectionObserver' in window) {
  const sections = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      return target ? { id: target.id, link, target } : null;
    })
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  if (sections.length > 0) {
    setActive(sections[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );

    sections.forEach(({ target }) => observer.observe(target));
  }
}

// Soft bottom fade disappears once the scrollable News list reaches the end.
const newsList = document.querySelector('.news-section .news-list');
if (newsList && newsList.parentElement) {
  const wrapper = newsList.parentElement;
  const updateFade = () => {
    const atEnd = newsList.scrollHeight - newsList.scrollTop - newsList.clientHeight <= 6;
    wrapper.classList.toggle('is-scrolled-end', atEnd);
  };
  newsList.addEventListener('scroll', updateFade, { passive: true });
  window.addEventListener('resize', updateFade, { passive: true });
  updateFade();
}
