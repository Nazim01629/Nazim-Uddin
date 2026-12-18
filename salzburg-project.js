// Salzburg spatial analysis project: add before the existing project cards.
(() => {
  const grid = document.getElementById("projectGrid");
  if (!grid || document.getElementById("salzburg-project")) return;

  const path = "images/salzburg-analysis/";
  const slides = [
    { file: "walking-accessibility.jpg", caption: "Walking accessibility: 5, 10, 15 and 20 minutes" },
    { file: "museum-comparison.png", caption: "Comparison of the five closest museums by driving and walking" },
    { file: "closest-museums.jpg", caption: "Network routes to the five closest museums" },
    { file: "closest-hotels.jpg", caption: "Twenty closest hotels to Getreidegasse" },
    { file: "kindergarten-museums.jpg", caption: "Museums within 10 minutes' walking distance of kindergartens" },
    { file: "route-comparison.png", caption: "Route optimization: comparison of three vehicle scenarios" },
    { file: "one-vehicle.jpg", caption: "Route optimization using one vehicle" },
    { file: "two-vehicles.jpg", caption: "Route optimization using two vehicles" },
    { file: "three-vehicles.jpg", caption: "Route optimization using three vehicles" }
  ];

  const card = document.createElement("article");
  card.className = "project-card salzburg-project";
  card.id = "salzburg-project";
  card.innerHTML = `
    <div class="salzburg-info">
      <h3>Spatial Analysis of Tourist Attractions in Salzburg</h3>
      <p class="salzburg-course">University of Salzburg · Methods in Spatial Analysis · 2026</p>
      <p>Network-based spatial analysis in ArcGIS Online to assess pedestrian accessibility, identify nearby museums and hotels, and optimize routes across Salzburg using OpenStreetMap tourism data and kindergarten locations.</p>
      <ul class="salzburg-results">
        <li><strong>31 attractions</strong> within a 20-minute walking area.</li>
        <li><strong>5 closest museums</strong> compared using walking and driving networks.</li>
        <li><strong>20 hotels</strong> near Getreidegasse, averaging 426.55 m of walking distance.</li>
        <li><strong>14 museums</strong> within 10-minute walking areas of kindergartens; one-, two- and three-vehicle routing scenarios evaluated.</li>
      </ul>
      <p>One vehicle minimized total distance (19.40 km); three vehicles reduced the longest individual route to 42.02 minutes.</p>
      <div class="project-tags">
        <span>ArcGIS Online</span><span>Network Analysis</span><span>Accessibility</span><span>Route Optimization</span><span>OpenStreetMap</span>
      </div>
    </div>
    <div class="salzburg-media" role="region" aria-label="Salzburg project maps and analysis">
      <div class="salzburg-toolbar">
        <button type="button" class="salzburg-mode" data-mode="slide" aria-pressed="true">Slideshow</button>
        <button type="button" class="salzburg-mode" data-mode="gallery" aria-pressed="false">Side-by-side gallery</button>
      </div>
      <div class="salzburg-slideshow">
        <figure>
          <a class="salzburg-image-link" target="_blank" rel="noopener" aria-label="Open full-size figure in a new tab">
            <img class="salzburg-main-image" alt="">
          </a>
          <figcaption class="salzburg-caption" aria-live="polite"></figcaption>
        </figure>
        <div class="salzburg-controls">
          <button type="button" data-action="previous" aria-label="Previous figure">← Previous</button>
          <span class="salzburg-counter" aria-live="polite"></span>
          <button type="button" data-action="next" aria-label="Next figure">Next →</button>
        </div>
      </div>
      <div class="salzburg-gallery" hidden>
        ${slides.map(({ file, caption }) => `
          <figure>
            <a href="${path + file}" target="_blank" rel="noopener">
              <img src="${path + file}" alt="${caption}" loading="lazy">
            </a>
            <figcaption>${caption}</figcaption>
          </figure>`).join("")}
      </div>
    </div>`;
  grid.prepend(card);

  let current = 0;
  let mode = "slide";
  const mainImage = card.querySelector(".salzburg-main-image");
  const imageLink = card.querySelector(".salzburg-image-link");
  const caption = card.querySelector(".salzburg-caption");
  const counter = card.querySelector(".salzburg-counter");
  const slideView = card.querySelector(".salzburg-slideshow");
  const galleryView = card.querySelector(".salzburg-gallery");

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    mainImage.src = path + slide.file;
    mainImage.alt = slide.caption;
    imageLink.href = path + slide.file;
    caption.textContent = slide.caption;
    counter.textContent = (current + 1) + " / " + slides.length;
  }

  card.querySelector('[data-action="previous"]').addEventListener("click", () => showSlide(current - 1));
  card.querySelector('[data-action="next"]').addEventListener("click", () => showSlide(current + 1));

  card.querySelectorAll(".salzburg-mode").forEach(button => {
    button.addEventListener("click", () => {
      mode = button.dataset.mode;
      slideView.hidden = mode !== "slide";
      galleryView.hidden = mode !== "gallery";
      card.classList.toggle("salzburg-gallery-open", mode === "gallery");
      card.querySelectorAll(".salzburg-mode").forEach(item => {
        item.setAttribute("aria-pressed", String(item.dataset.mode === mode));
      });
    });
  });
  card.addEventListener("keydown", event => {
    if (mode !== "slide") return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  showSlide(0);
})();
