export function initializeTimeline() {
  const timelineItems = document.querySelectorAll('.timeline-item');
  const timeline = document.querySelector('.timeline');

  if (!timeline || timelineItems.length === 0) return;

  timeline.classList.add('timeline-ready');

  if (!('IntersectionObserver' in window)) {
    timelineItems.forEach(item => item.classList.add('show'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  timelineItems.forEach(item => observer.observe(item));
}
