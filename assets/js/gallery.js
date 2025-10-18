function createThumb(item, index, onSelect) {
  const thumbButton = document.createElement("button");
  thumbButton.type = "button";
  thumbButton.className = "gallery-thumb";
  thumbButton.setAttribute("data-index", String(index));
  thumbButton.setAttribute("aria-label", item.title || `Gallery highlight ${index + 1}`);

  if (item.thumb) {
    const thumbImage = document.createElement("img");
    thumbImage.src = item.thumb;
    thumbImage.alt = item.alt || item.title || `Gallery highlight ${index + 1}`;
    thumbButton.appendChild(thumbImage);
  }

  const label = document.createElement("span");
  label.className = "thumb-label";
  label.textContent = item.shortLabel || item.title || `Highlight ${index + 1}`;
  thumbButton.appendChild(label);

  thumbButton.addEventListener("click", () => onSelect(index));

  return thumbButton;
}

function renderDisplay(displayEl, captionEl, item) {
  if (!item) return;

  if (item.type === "video") {
    displayEl.innerHTML = `
      <iframe
        src="${item.src}"
        title="${item.title || "Foundation highlight video"}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `;
  } else {
    displayEl.innerHTML = `
      <figure>
        <img src="${item.src}" alt="${item.alt || item.title || "Foundation highlight image"}" loading="lazy" />
      </figure>
    `;
  }

  if (captionEl) {
    captionEl.textContent = item.caption || "";
  }
}

function updateThumbStates(thumbs, activeIndex) {
  thumbs.forEach((thumb, index) => {
    const isActive = index === activeIndex;
    thumb.dataset.active = isActive ? "true" : "false";
    thumb.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

export function initGallery(containerId, items = []) {
  const container = document.getElementById(containerId);

  if (!container) {
    console.warn(`[Gallery] Container with id "${containerId}" not found.`);
    return;
  }

  if (!Array.isArray(items) || items.length === 0) {
    container.innerHTML = `<p>No highlights available at this time.</p>`;
    return;
  }

  container.classList.add("gallery");
  container.setAttribute("role", "region");
  container.setAttribute("aria-label", "Foundation highlights gallery");
  container.setAttribute("tabindex", "0");
  container.innerHTML = `
    <div class="gallery-display" aria-live="polite"></div>
    <div class="gallery-caption"></div>
    <div class="gallery-controls">
      <button class="gallery-nav gallery-nav--prev" type="button" aria-label="Previous highlight">Previous</button>
      <div class="gallery-thumbs" role="list"></div>
      <button class="gallery-nav gallery-nav--next" type="button" aria-label="Next highlight">Next</button>
    </div>
  `;

  const displayEl = container.querySelector(".gallery-display");
  const captionEl = container.querySelector(".gallery-caption");
  const thumbsContainer = container.querySelector(".gallery-thumbs");
  const prevButton = container.querySelector(".gallery-nav--prev");
  const nextButton = container.querySelector(".gallery-nav--next");

  let currentIndex = 0;
  const thumbs = items.map((item, index) => {
    const thumb = createThumb(item, index, (targetIndex) => {
      currentIndex = targetIndex;
      render();
    });
    thumbsContainer.appendChild(thumb);
    return thumb;
  });

  function render() {
    const currentItem = items[currentIndex];
    renderDisplay(displayEl, captionEl, currentItem);
    updateThumbStates(thumbs, currentIndex);
    prevButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === items.length - 1;
  }

  prevButton.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      render();
    }
  });

  nextButton.addEventListener("click", () => {
    if (currentIndex < items.length - 1) {
      currentIndex += 1;
      render();
    }
  });

  container.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (currentIndex > 0) {
        currentIndex -= 1;
        render();
      }
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      if (currentIndex < items.length - 1) {
        currentIndex += 1;
        render();
      }
    }
  });

  render();
}
