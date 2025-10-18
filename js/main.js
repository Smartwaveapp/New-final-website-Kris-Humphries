const sharedStats = {
  kidsTrained: 18240,
  scholarshipsFunded: 612,
  statesServed: 32,
};

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

const counters = document.querySelectorAll('[data-count]');
const numberFormatter = new Intl.NumberFormat('en-US');
const animatedElements = new WeakSet();

function animateCounter(element, target) {
  if (prefersReducedMotion.matches) {
    element.textContent = numberFormatter.format(target);
    return;
  }

  const start = 0;
  const duration = 1800;
  const startTime = performance.now();

  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(start + easedProgress * (target - start));
    element.textContent = numberFormatter.format(value);

    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

function hydrateCounters(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || animatedElements.has(entry.target)) {
      return;
    }

    const key = entry.target.getAttribute('data-count');
    const targetValue = sharedStats[key];

    if (typeof targetValue === 'number') {
      animateCounter(entry.target, targetValue);
      animatedElements.add(entry.target);
      observer.unobserve(entry.target);
    }
  });
}

if (counters.length) {
  const observer = new IntersectionObserver(hydrateCounters, {
    threshold: 0.4,
  });

  counters.forEach((counter) => {
    const key = counter.getAttribute('data-count');
    const targetValue = sharedStats[key];
    if (typeof targetValue === 'number') {
      counter.textContent = prefersReducedMotion.matches
        ? numberFormatter.format(targetValue)
        : '0';
      observer.observe(counter);
    }
  });
}

const currentYearNode = document.getElementById('current-year');
if (currentYearNode) {
  currentYearNode.textContent = new Date().getFullYear();
}
