const movies = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      genres: ["Hành động", "Khoa học viễn tưởng"],
      poster: "images/inception.jpg",
      description: "Một tên trộm có khả năng xâm nhập vào giấc mơ người khác để trộm ý tưởng.",
      director: "Christopher Nolan",
      actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"]
    },
    {
      id: 2,
      title: "Parasite",
      year: 2019,
      genres: ["Kịch", "Hài", "Tội phạm"],
      poster: "images/parasite.jpg",
      description: "Một gia đình nghèo tìm cách xâm nhập vào cuộc sống của một gia đình giàu có một cách tinh vi.",
      director: "Bong Joon-ho",
      actors: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"]
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      genres: ["Hành động", "Tội phạm", "Kịch"],
      poster: "images/dark_knight.jpg",
      description: "Batman đối đầu với kẻ thù tàn bạo Joker để bảo vệ Gotham City.",
      director: "Christopher Nolan",
      actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"]
    },
    {
      id: 4,
      title: "Interstellar",
      year: 2014,
      genres: ["Phiêu lưu", "Khoa học viễn tưởng", "Kịch"],
      poster: "images/interstellar.jpg",
      description: "Một nhóm phi hành gia du hành qua lỗ sâu để tìm kiếm nơi ở mới cho nhân loại.",
      director: "Christopher Nolan",
      actors: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"]
    },
    {
      id: 5,
      title: "Avengers: Endgame",
      year: 2019,
      genres: ["Hành động", "Siêu anh hùng", "Phiêu lưu"],
      poster: "images/avengers_endgame.jpg",
      description: "Các siêu anh hùng tập hợp để đánh bại Thanos và cứu vũ trụ.",
      director: "Anthony Russo, Joe Russo",
      actors: ["Robert Downey Jr.", "Chris Evans", "Scarlett Johansson"]
    }
  ];
  
  let selectedGenres = new Set();
  let searchTerm = "";
  
  const movieList = document.getElementById("movie-list");
  const genreFilters = document.getElementById("genre-filters");
  const searchInput = document.getElementById("search-input");
  const toggleDarkMode = document.getElementById("toggle-dark-mode");
  const modal = document.getElementById("movie-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalBody = document.getElementById("modal-body");
  
  // Hàm render danh sách phim theo filter
  function renderMovies() {
    let filtered = movies.filter(movie => {
      // Lọc theo thể loại (nếu có)
      if (selectedGenres.size > 0 && !movie.genres.some(g => selectedGenres.has(g))) {
        return false;
      }
      // Lọc theo từ khóa tìm kiếm
      if (searchTerm.trim() !== "" && !movie.title.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      return true;
    });
  
    movieList.innerHTML = "";
  
    if (filtered.length === 0) {
      movieList.innerHTML = `<p style="font-size:1.2rem; color: var(--primary-color); text-align:center;">Không có phim phù hợp.</p>`;
      return;
    }
  
    filtered.forEach(movie => {
      const card = document.createElement("div");
      card.classList.add("movie-card");
      card.tabIndex = 0; // cho bàn phím focus
      card.dataset.id = movie.id;
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("aria-label", `Xem chi tiết phim ${movie.title}`);
  
      card.innerHTML = `
        <img class="movie-poster" src="${movie.poster}" alt="Poster phim ${movie.title}" loading="lazy" />
        <div class="movie-info">
          <h4 class="movie-title">${movie.title}</h4>
          <p class="movie-year">${movie.year}</p>
        </div>
      `;
  
      card.addEventListener("click", () => openModal(movie.id));
      card.addEventListener("keypress", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          openModal(movie.id);
        }
      });
  
      movieList.appendChild(card);
    });
  }
  
  // Hàm tạo checkbox thể loại động
  function renderGenreFilters() {
    const genresSet = new Set();
    movies.forEach(movie => movie.genres.forEach(g => genresSet.add(g)));
    const genres = Array.from(genresSet).sort();
  
    const container = document.createElement("div");
  
    genres.forEach(genre => {
      const id = `genre-${genre.replace(/\s+/g, "-")}`;
  
      const label = document.createElement("label");
      label.htmlFor = id;
  
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = id;
      checkbox.value = genre;
      checkbox.setAttribute("aria-label", `Lọc phim thể loại ${genre}`);
  
      checkbox.addEventListener("change", (e) => {
        if (e.target.checked) selectedGenres.add(e.target.value);
        else selectedGenres.delete(e.target.value);
        renderMovies();
      });
  
      label.appendChild(checkbox);
      label.appendChild(document.createTextNode(" " + genre));
      container.appendChild(label);
      container.appendChild(document.createElement("br"));
    });
  
    genreFilters.appendChild(container);
  }
  
  // Hàm debounce để tránh lọc quá nhiều lần khi gõ tìm kiếm
  function debounce(fn, delay) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }
  
  const handleSearchInput = debounce((e) => {
    searchTerm = e.target.value.trim();
    renderMovies();
  }, 400);
  
  searchInput.addEventListener("input", handleSearchInput);
  
  // Modal chi tiết phim
  function openModal(id) {
    const movie = movies.find(m => m.id === id);
    if (!movie) return;
  
    modalBody.innerHTML = `
      <img src="${movie.poster}" alt="Poster ${movie.title}" />
      <h2 id="modal-movie-title">${movie.title} (${movie.year})</h2>
      <p><strong>Đạo diễn:</strong> ${movie.director}</p>
      <p><strong>Diễn viên:</strong> ${movie.actors.join(", ")}</p>
      <p id="modal-movie-desc">${movie.description}</p>
    `;
  
    modal.classList.remove("hidden");
    modal.setAttribute('aria-hidden', 'false');
  
    // Khi modal mở thì focus vào nút đóng để dễ thao tác bàn phím
    modalCloseBtn.focus();
  }
  
  modalCloseBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.setAttribute('aria-hidden', 'true');
  });
  
  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modal.setAttribute('aria-hidden', 'true');
    }
  });
  
  // Dark mode: lưu trạng thái localStorage
  function initDarkMode() {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode === "enabled") {
      document.body.classList.add("dark-mode");
      toggleDarkMode.checked = true;
    }
  
    toggleDarkMode.addEventListener("change", () => {
      if (toggleDarkMode.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("darkMode", "enabled");
      } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("darkMode", "disabled");
      }
    });
  }
  
  function init() {
    renderGenreFilters();
    renderMovies();
    initDarkMode();
  }
  
  init();
  