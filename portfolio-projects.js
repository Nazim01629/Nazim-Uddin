/* Project data and interactive galleries for Nazim Uddin's portfolio.
   Add another image filename to an images array to show it in the slideshow. */
(() => {
  "use strict";

  function photo(file, caption) {
    return { file: "images/" + file, caption };
  }

  // Existing projects: the original photo and up to four additional photos.
  // Missing files are automatically skipped.
  function projectPhotos(name, title) {
    return ["", "-2", "-3", "-4", "-5"].map((suffix, index) =>
      ({ ...photo("project-" + name + suffix + ".jpg", title + " — image " + (index + 1)), alternate: "images/project-" + name + suffix + ".png" })
    );
  }

  function salzburgPhoto(file, caption) {
    return {
      file: "images/salzburg-analysis/" + file,
      alternate: "images/" + file,
      caption
    };
  }

  const portfolioProjects = [
     {
  id: "salzburg-terrain",
  title: "Terrain Analysis of Salzburg",
  subtitle: "University of Salzburg · Methods in Spatial Analysis · 2026",

  summary: "DEM-based terrain analysis comparing elevation, slope and aspect at 5 m, 10 m and 100 m spatial resolutions.",

  description: [
    "This study examined terrain characteristics in a selected catchment in eastern Salzburg using ArcGIS Online and ArcGIS Pro.",

    "Elevation, hillshade, slope and aspect maps were prepared using a 5 m digital elevation model. Five elevation zones were established at 200 m intervals to calculate zonal statistics and slope distributions.",

    "The analysis compared 5 m, 10 m and 100 m DEM resolutions to evaluate the influence of spatial resolution on terrain representation and slope calculations."
  ],

  results: [
    "Elevation ranged from approximately 415 to 1,278 metres.",
    "The overall mean slope at 5 m resolution was approximately 14°.",
    "The highest zonal mean slope was 33.83°.",
    "Maximum mapped slope decreased from 78.81° to 45.80° between 5 m and 100 m resolutions.",
    "Coarser DEM resolutions reduced local terrain details."
  ],

  tags: [
    "ArcGIS Online",
    "ArcGIS Pro",
    "DEM",
    "Terrain Analysis",
    "Raster Analysis",
    "Zonal Statistics"
  ],

  images: [
    photo("Terrain analysis/elevation.jpg", "Elevation Map"),
    photo("Terrain analysis/catchment.png", "Selected Catchment"),
    photo("Terrain analysis/hillshade.jpg", "Hillshade Map"),
    photo("Terrain analysis/slope-5m.jpg", "Slope Map"),
    photo("Terrain analysis/aspect.jpg", "Aspect Map"),
    photo("Terrain analysis/slope-histogram.png", "Slope Distribution"),
    photo("Terrain analysis/zonal-histograms-5m.png", "5 m Zonal Histograms"),
    photo("Terrain analysis/zonal-slope-5m.jpg", "Slope at 5 m Resolution"),
    photo("Terrain analysis/zonal-slope-10m.jpg", "Slope at 10 m Resolution"),
    photo("Terrain analysis/zonal-slope-100m.jpg", "Slope at 100 m Resolution"),
    photo("Terrain analysis/zonal-histograms-10m.png", "10 m Zonal Histograms"),
    photo("Terrain analysis/zonal-histograms-100m.png", "100 m Zonal Histograms")
  ]
},
    {
      id: "salzburg",
      title: "Spatial Analysis of Tourist Attractions in Salzburg",
      subtitle: "University of Salzburg · Methods in Spatial Analysis · 2026",
      summary: "Network-based accessibility analysis and route optimization using ArcGIS Online in Salzburg, Austria.",
      description: [
        "This academic project explored how the pedestrian and road networks shape access to tourist attractions, museums and hotels across Salzburg. OpenStreetMap tourism data and kindergarten locations were analysed in ArcGIS Online.",
        "The analysis used Generate Travel Areas, Aggregate Points, Find Closest and Plan Routes. Walking-time zones were calculated at 5, 10, 15 and 20 minutes, and museum and hotel proximity was assessed using network distance rather than straight-line distance."
      ],
      results: [
        "31 tourist attractions were identified within a 20-minute walking area.",
        "The five closest museums were compared using walking and driving networks.",
        "The 20 closest hotels to Getreidegasse had a mean walking distance of 426.55 metres.",
        "14 museums lay within 10-minute walking areas of kindergartens.",
        "One vehicle minimized total travel distance (19.40 km); three vehicles reduced the longest individual route to 42.02 minutes."
      ],
      tags: ["ArcGIS Online", "Network Analysis", "Accessibility", "Route Optimization", "OpenStreetMap"],
      images: [
        salzburgPhoto("closest-hotels.jpg", "Twenty closest hotels to Getreidegasse"),
        salzburgPhoto("kindergarten-museums.jpg", "Museums within 10 minutes' walking distance of kindergartens"),
        salzburgPhoto("walking-accessibility.jpg", "Walking accessibility: 5, 10, 15 and 20 minutes"),
        salzburgPhoto("museum-comparison.png", "Walking and driving comparison of the five closest museums"),
        salzburgPhoto("closest-museums.jpg", "Network routes to the five closest museums"),
        salzburgPhoto("route-comparison.png", "Route optimization: comparison of three vehicle scenarios"),
        salzburgPhoto("one-vehicle.jpg", "Route optimization using one vehicle"),
        salzburgPhoto("two-vehicles.jpg", "Route optimization using two vehicles"),
        salzburgPhoto("three-vehicles.jpg", "Route optimization using three vehicles")
      ]
    },
    {
      id: "oil-spill",
      title: "Oil Spill Monitoring & Simulation",
      subtitle: "Coastal Bangladesh",
      summary: "GIS and remote sensing work focused on detecting and simulating oil spills in the eastern coastal area of Bangladesh.",
      description: [
        "This research investigates oil spill detection and simulation in the eastern coastal area of Bangladesh using GIS and remote sensing techniques.",
        "The project explores how satellite imagery and geospatial analysis can support the monitoring of coastal pollution and help understand the spatial distribution of oil spills."
      ],
      tags: ["Remote Sensing", "GIS", "Coastal Monitoring"],
      images: projectPhotos("oil-spill", "Oil Spill Monitoring & Simulation")
    },
    {
      id: "wetland",
      title: "Wetland Change & Livelihood Impact",
      subtitle: "Chanda Beel, Gopalganj, Bangladesh",
      summary: "Machine learning-based wetland change analysis with attention to livelihood impacts.",
      description: [
        "This research examines wetland change in Chanda Beel, Gopalganj, Bangladesh, applying machine learning algorithms to study changes in wetland landscapes.",
        "It connects geospatial analysis of wetland conditions with the implications of environmental change for local livelihoods."
      ],
      tags: ["Machine Learning", "Wetlands", "Land Use"],
      publication: { title: "Read the published article in Next Research", url: "https://doi.org/10.1016/j.nexres.2026.101556" },
      images: projectPhotos("wetland", "Wetland Change & Livelihood Impact")
    },
    {
      id: "flood",
      title: "Flood Susceptibility Prediction",
      subtitle: "Bangladesh",
      summary: "GIS and machine learning research on flood susceptibility, hydro-climatic extremes and land-use dynamics.",
      description: [
        "This project focuses on spatial prediction of flood susceptibility using GIS and machine learning approaches.",
        "The research considers hydro-climatic extremes and land-use dynamics to investigate where flood susceptibility is concentrated."
      ],
      tags: ["Flood", "Machine Learning", "Risk Mapping"],
      images: projectPhotos("flood", "Flood Susceptibility Prediction")
    },
    {
      id: "landuse",
      title: "Land Use & Socio-economic Survey",
      subtitle: "Khurulia Mouza, Cox's Bazar, Bangladesh",
      summary: "Field-based study of land-use patterns and socio-economic conditions.",
      description: [
        "This field-based project investigates land-use patterns and socio-economic conditions in Khurulia Mouza, Cox's Bazar, Bangladesh.",
        "The study brings together observations of the local landscape and socio-economic information to better understand relationships between land use and community conditions."
      ],
      tags: ["Field Survey", "Land Use", "Socio-economic"],
      images: projectPhotos("landuse", "Land Use & Socio-economic Survey")
    },
    {
      id: "hydro",
      title: "Hydro-geomorphological Investigation",
      subtitle: "Rarikhal and Vagyakul, Munshiganj, Bangladesh",
      summary: "Field investigation of hydro-geomorphological conditions in Munshiganj.",
      description: [
        "This project investigates hydro-geomorphological conditions in the Rarikhal and Vagyakul area of Munshiganj, Bangladesh.",
        "It focuses on understanding the relationship between water processes and landforms through geographical field investigation."
      ],
      tags: ["Hydrology", "Geomorphology", "Field Work"],
      images: projectPhotos("hydro", "Hydro-geomorphological Investigation")
    },
    {
      id: "agriculture",
      title: "Agricultural Adjustment in Hazard-prone Areas",
      subtitle: "Gangachara Upazila, Rangpur, Bangladesh",
      summary: "Study of agricultural adjustment in natural hazard-prone areas.",
      description: [
        "This project studies agricultural adjustment in natural hazard-prone areas of Gangachara Upazila, Rangpur, Bangladesh.",
        "The focus is on how agriculture relates to local hazards and the ways agricultural activities adapt to challenging environmental conditions."
      ],
      tags: ["Agriculture", "Hazards", "Adaptation"],
      images: projectPhotos("agriculture", "Agricultural Adjustment in Hazard-prone Areas")
    }
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const loadCache = new Map();

  function imageExists(url) {
    if (!loadCache.has(url)) {
      loadCache.set(url, new Promise(resolve => {
        const image = new Image();
        image.onload = () => resolve(true);
        image.onerror = () => resolve(false);
        image.src = url;
      }));
    }
    return loadCache.get(url);
  }

  async function availablePhotos(project) {
    const checked = await Promise.all(project.images.map(async item => {
      if (await imageExists(item.file)) return item;
      if (item.alternate && await imageExists(item.alternate)) return { ...item, file: item.alternate };
      return null;
    }));
    return checked.filter(Boolean);
  }

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function button(label, className = "pp-button") {
    const node = el("button", className, label);
    node.type = "button";
    return node;
  }

  function tags(project) {
    const node = el("div", "project-tags");
    project.tags.forEach(tag => node.append(el("span", "", tag)));
    return node;
  }

  function updateImage(frame, img, placeholder, slide) {
    if (!slide) {
      img.hidden = true;
      placeholder.hidden = false;
      return;
    }
    img.src = slide.file;
    img.alt = slide.caption;
    img.hidden = false;
    placeholder.hidden = true;
    if (!reduceMotion.matches && typeof img.animate === "function") {
      img.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 450 });
    }
  }

  function makeCard(project, state, duplicate = false) {
    const card = el("a", "pp-card");
    card.href = "project.html?id=" + encodeURIComponent(project.id);
    card.setAttribute("aria-label", "View project: " + project.title);
    if (duplicate) {
      card.tabIndex = -1;
      card.setAttribute("aria-hidden", "true");
    }

    const frame = el("div", "pp-card-image");
    const img = el("img", "pp-card-photo");
    img.hidden = true;
    img.alt = "";
    const placeholder = el("div", "pp-image-placeholder", "Loading project image…");
    const count = el("span", "pp-image-count");
    count.hidden = true;
    frame.append(img, placeholder, count);

    const body = el("div", "pp-card-body");
    body.append(el("p", "pp-card-location", project.subtitle),
      el("h3", "", project.title),
      el("p", "pp-summary", project.summary),
      tags(project),
      el("span", "pp-details-link", "View project →"));
    card.append(frame, body);
    state.views.push({frame, img, placeholder, count});
    return card;
  }

  function renderCards(state) {
    const slide = state.photos[state.index];
    state.views.forEach(view => {
      updateImage(view.frame, view.img, view.placeholder, slide);
      if (!slide) view.placeholder.textContent = "Image not available yet";
      view.count.hidden = state.photos.length <= 1;
      view.count.textContent = (state.index + 1) + " / " + state.photos.length;
    });
  }

  function initHome(grid) {
    grid.replaceChildren();
    grid.classList.add("portfolio-carousel");
    grid.classList.add("visible");
    grid.setAttribute("role", "region");
    grid.setAttribute("aria-label", "Project carousel");

    // Remove the upload instructions formerly visible on the public homepage.
    const note = document.querySelector("#projects .section-note");
    if (note && note.textContent.includes("Replace the image files")) note.remove();

    const controls = el("div", "pp-carousel-controls");
    const prev = button("← Previous");
    const play = button(reduceMotion.matches ? "Play autoplay" : "Pause autoplay");
    const next = button("Next →");
    controls.append(prev, play, next);

    const track = el("div", "pp-track");
    track.tabIndex = 0;
    track.setAttribute("aria-label", "Scrollable project cards");
    grid.append(controls, track);

    const states = portfolioProjects.map(project => ({ project, photos: [], index: 0, views: [] }));
    states.forEach(state => {
      track.append(makeCard(state.project, state));
      availablePhotos(state.project).then(photos => { state.photos = photos; renderCards(state); });
    });

    // Duplicate the first three cards so the forward movement can loop seamlessly.
    states.slice(0, 3).forEach(state => {
      track.append(makeCard(state.project, state, true));
    });

    let paused = reduceMotion.matches;
    let hovered = false;
    let focused = false;
    let moving = false;
    let settleTimer;
    const size = () => {
      const first = track.children[0], second = track.children[1];
      return second.offsetLeft - first.offsetLeft;
    };
    function jump(index, smooth) {
      track.scrollTo({ left: Math.max(0, index * size()), behavior: smooth && !reduceMotion.matches ? "smooth" : "auto" });
    }
    function move(direction) {
      if (moving || size() <= 0) return;
      let index = Math.round(track.scrollLeft / size());
      const n = states.length;
      if (direction > 0 && index >= n) {
        jump(0, false);
        index = 0;
      }
      if (direction < 0 && index <= 0) {
        jump(n, false);
        index = n;
      }
      const target = index + direction;
      moving = true;
      jump(target, true);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (target >= n) jump(target - n, false);
        moving = false;
      }, reduceMotion.matches ? 50 : 700);
    }
    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    play.addEventListener("click", () => {
      paused = !paused;
      play.textContent = paused ? "Play autoplay" : "Pause autoplay";
      play.setAttribute("aria-pressed", String(paused));
    });
    play.setAttribute("aria-pressed", String(paused));

    track.addEventListener("pointerenter", () => { hovered = true; });
    track.addEventListener("pointerleave", () => { hovered = false; });
    track.addEventListener("focusin", () => { focused = true; });
    track.addEventListener("focusout", () => { setTimeout(() => { focused = track.contains(document.activeElement); }, 0); });
    track.addEventListener("keydown", event => {
      if (event.target !== track) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    });
    window.addEventListener("resize", () => { clearTimeout(settleTimer); moving = false; jump(0, false); });
    function shouldPlay() {
      return !paused && !hovered && !focused && !document.hidden;
    }
    setInterval(() => { if (shouldPlay()) move(1); }, 4500);
    setInterval(() => {
      if (!shouldPlay()) return;
      states.forEach(state => {
        if (state.photos.length > 1) {
          state.index = (state.index + 1) % state.photos.length;
          renderCards(state);
        }
      });
    }, 3200);
  }

  function initDetail(root) {
    const id = new URLSearchParams(window.location.search).get("id");
    const project = portfolioProjects.find(item => item.id === id);
    if (!project) {
      root.append(el("h1", "", "Project not found"), el("p", "", "Return to the portfolio to choose a project."));
      return;
    }
    document.title = project.title + " | Nazim Uddin";
    const header = el("header", "pp-detail-heading");
    header.append(el("p", "pp-detail-location", project.subtitle),
      el("h1", "", project.title), el("p", "pp-detail-summary", project.summary), tags(project));
    root.append(header);

    const layout = el("div", "pp-detail-layout");
    const content = el("article", "pp-detail-content");
    content.append(el("h2", "", "Project overview"));
    project.description.forEach(paragraph => content.append(el("p", "", paragraph)));
    if (project.results) {
      content.append(el("h2", "", "Key findings"));
      const list = el("ul", "pp-results");
      project.results.forEach(result => list.append(el("li", "", result)));
      content.append(list);
    }
    if (project.publication) {
      content.append(el("h2", "", "Related publication"));
      const link = el("a", "pp-publication", project.publication.title + " ↗");
      link.href = project.publication.url;
      link.target = "_blank";
      link.rel = "noopener";
      content.append(link);
    }

    const gallery = el("section", "pp-detail-gallery");
    gallery.setAttribute("aria-label", "Project photographs and figures");
    const frame = el("div", "pp-detail-frame");
    const link = el("a", "pp-full-image");
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", "Open full-size image in a new tab");
    const img = el("img", "pp-detail-photo"); img.hidden = true; img.alt = "";
    link.append(img);
    const placeholder = el("div", "pp-image-placeholder", "Loading project images…");
    frame.append(link, placeholder);
    const caption = el("p", "pp-caption");
    const controls = el("div", "pp-detail-controls");
    const prev = button("← Previous");
    const count = el("span", "pp-counter");
    const next = button("Next →");
    const play = button(reduceMotion.matches ? "Play slideshow" : "Pause slideshow");
    controls.append(prev, count, next, play);
    controls.hidden = true;
    const thumbnails = el("div", "pp-thumbnails");
    gallery.append(frame, caption, controls, thumbnails);
    layout.append(gallery, content);
    root.append(layout);

    let photos = [];
    let index = 0;
    let paused = reduceMotion.matches;
    let hovered = false;
    function show(i) {
      if (!photos.length) return;
      index = (i + photos.length) % photos.length;
      const slide = photos[index];
      updateImage(frame, img, placeholder, slide);
      link.href = slide.file;
      caption.textContent = slide.caption;
      count.textContent = (index + 1) + " / " + photos.length;
      Array.from(thumbnails.children).forEach((thumb, j) => thumb.setAttribute("aria-current", j === index ? "true" : "false"));
    }
    availablePhotos(project).then(list => {
      photos = list;
      if (!photos.length) { placeholder.textContent = "No project images available yet."; return; }
      controls.hidden = photos.length < 2;
      if (photos.length > 1) photos.forEach((slide, i) => {
        const thumb = button("", "pp-thumbnail");
        thumb.setAttribute("aria-label", "View image " + (i + 1) + ": " + slide.caption);
        const pic = el("img"); pic.src = slide.file; pic.alt = ""; pic.loading = "lazy";
        thumb.append(pic);
        thumb.addEventListener("click", () => show(i));
        thumbnails.append(thumb);
      });
      show(0);
    });
    prev.addEventListener("click", () => show(index - 1));
    next.addEventListener("click", () => show(index + 1));
    play.addEventListener("click", () => {
      paused = !paused;
      play.textContent = paused ? "Play slideshow" : "Pause slideshow";
      play.setAttribute("aria-pressed", String(paused));
    });
    play.setAttribute("aria-pressed", String(paused));
    gallery.addEventListener("pointerenter", () => { hovered = true; });
    gallery.addEventListener("pointerleave", () => { hovered = false; });
    gallery.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); show(index + (e.key === "ArrowRight" ? 1 : -1)); }
    });
    setInterval(() => {
      if (!paused && !hovered && !document.hidden && !gallery.contains(document.activeElement) && photos.length > 1) show(index + 1);
    }, 4200);
  }

  // The detail page uses the same theme as the existing homepage.
  function initDetailTheme() {
    const toggle = document.getElementById("detailTheme");
    if (!toggle) return;
    function setTheme(theme) {
      if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
      else document.documentElement.removeAttribute("data-theme");
      toggle.textContent = theme === "dark" ? "☀️" : "🌙";
      toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    let theme = "light";
    try { theme = localStorage.getItem("theme") || "light"; } catch (_) {}
    setTheme(theme);
    toggle.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      setTheme(theme);
      try { localStorage.setItem("theme", theme); } catch (_) {}
    });
  }

  const grid = document.getElementById("projectGrid");
  const detail = document.getElementById("portfolioProjectDetail");
  if (grid) initHome(grid);
  if (detail) { initDetailTheme(); initDetail(detail); }
})();
