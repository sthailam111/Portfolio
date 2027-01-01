const galleryPhotos = [
  { title: "Collaborative learning", category: "Academic", image: "photo-1524178232363-1fb2b075b655" },
  { title: "Students in discussion", category: "Academic", image: "photo-1523240795612-9a054b0db644" },
  { title: "Classroom exchange", category: "Academic", image: "photo-1509062522246-3755977927d7" },
  { title: "Student community", category: "Events", image: "photo-1517486808906-6ca8b3f04846" },
  { title: "A day of activities", category: "Events", image: "photo-1511632765486-a01980e01a18" },
  { title: "Campus gathering", category: "Events", image: "photo-1523580494863-6f3031224c94" },
  { title: "Workshop collaboration", category: "Workshops", image: "photo-1521737711867-e3b97375f902" },
  { title: "Working through ideas", category: "Workshops", image: "photo-1516321318423-f06f85e504b3" },
  { title: "Group project session", category: "Workshops", image: "photo-1519389950473-47ba0277781c" },
  { title: "Guest lecture", category: "Seminars", image: "photo-1475721027785-f74eccf877e2" },
  { title: "Sharing perspectives", category: "Seminars", image: "photo-1505373877841-8d25f7d46678" },
  { title: "Academic conversation", category: "Seminars", image: "photo-1517245386807-bb43f82c33c4" },
  { title: "Conference session", category: "Conferences", image: "photo-1511578314322-379afb476865" },
  { title: "A panel discussion", category: "Conferences", image: "photo-1504384308090-c894fdcc538d" },
  { title: "Meeting of ideas", category: "Conferences", image: "photo-1497366754035-f200968a6e72" },
  { title: "Campus life", category: "Campus", image: "photo-1523580494863-6f3031224c94" },
  { title: "Learning together", category: "Campus", image: "photo-1522071820081-009f0129c71c" },
  { title: "A place to learn", category: "Campus", image: "photo-1528605248644-14dd04022da1" }
].map((photo) => ({
  ...photo,
  date: "Illustrative image · date not applicable",
  src: `https://images.unsplash.com/${photo.image}?auto=format&fit=crop&w=1000&q=82`,
  largeSrc: `https://images.unsplash.com/${photo.image}?auto=format&fit=crop&w=1700&q=88`
}));

const galleryGrid = document.querySelector("#gallery-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const pagination = document.querySelector("#gallery-pagination");
const countLabel = document.querySelector("#gallery-count");
const lightbox = document.querySelector("#lightbox");

if (galleryGrid && pagination && lightbox) {
  const pageSize = 9;
  let activeCategory = "all";
  let activePage = 1;
  let visiblePhotos = galleryPhotos;
  let lightboxIndex = 0;

  const updateLightbox = () => {
    const photo = visiblePhotos[lightboxIndex];
    document.querySelector("#lightbox-image").src = photo.largeSrc;
    document.querySelector("#lightbox-image").alt = `${photo.title}; illustrative stock photograph`;
    document.querySelector("#lightbox-title").textContent = photo.title;
    document.querySelector("#lightbox-category").textContent = photo.category;
    document.querySelector("#lightbox-date").textContent = photo.date;
  };

  const showLightboxPhoto = (direction) => {
    lightboxIndex = (lightboxIndex + direction + visiblePhotos.length) % visiblePhotos.length;
    updateLightbox();
  };

  const renderPagination = (pageCount) => {
    pagination.replaceChildren();
    if (pageCount <= 1) return;

    const previous = document.createElement("button");
    previous.type = "button";
    previous.className = "page-button";
    previous.textContent = "Previous";
    previous.setAttribute("aria-label", "Previous gallery page");
    previous.disabled = activePage === 1;
    previous.addEventListener("click", () => renderPage(activePage - 1));
    pagination.append(previous);

    for (let page = 1; page <= pageCount; page += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "page-button";
      button.textContent = String(page);
      button.setAttribute("aria-label", `Gallery page ${page}`);
      if (page === activePage) button.setAttribute("aria-current", "page");
      button.addEventListener("click", () => renderPage(page));
      pagination.append(button);
    }

    const next = document.createElement("button");
    next.type = "button";
    next.className = "page-button";
    next.textContent = "Next";
    next.setAttribute("aria-label", "Next gallery page");
    next.disabled = activePage === pageCount;
    next.addEventListener("click", () => renderPage(activePage + 1));
    pagination.append(next);
  };

  const renderPage = (requestedPage) => {
    visiblePhotos = activeCategory === "all"
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === activeCategory);
    const pageCount = Math.max(1, Math.ceil(visiblePhotos.length / pageSize));
    activePage = Math.min(Math.max(requestedPage, 1), pageCount);
    const start = (activePage - 1) * pageSize;
    const pagePhotos = visiblePhotos.slice(start, start + pageSize);

    galleryGrid.replaceChildren();
    pagePhotos.forEach((photo, index) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.className = "gallery-open";
      openButton.setAttribute("aria-label", `View ${photo.title}, ${photo.category}`);
      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = `${photo.title}; illustrative stock photograph`;
      image.loading = "lazy";
      image.decoding = "async";
      openButton.append(image);
      openButton.addEventListener("click", () => {
        lightboxIndex = start + index;
        updateLightbox();
        lightbox.showModal();
      });

      const copy = document.createElement("div");
      copy.className = "gallery-card-copy";
      const category = document.createElement("span");
      category.className = "gallery-category";
      category.textContent = photo.category;
      const title = document.createElement("h3");
      title.textContent = photo.title;
      const date = document.createElement("span");
      date.className = "gallery-date";
      date.textContent = photo.date;
      copy.append(category, title, date);
      card.append(openButton, copy);
      galleryGrid.append(card);
    });

    countLabel.textContent = `Showing ${start + 1}–${Math.min(start + pagePhotos.length, visiblePhotos.length)} of ${visiblePhotos.length}`;
    renderPagination(pageCount);
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      filterButtons.forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle("is-selected", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });
      renderPage(1);
    });
  });

  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  document.querySelector(".lightbox-prev").addEventListener("click", () => showLightboxPhoto(-1));
  document.querySelector(".lightbox-next").addEventListener("click", () => showLightboxPhoto(1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showLightboxPhoto(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showLightboxPhoto(1);
    }
  });

  renderPage(1);
}
