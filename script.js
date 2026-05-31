  (function() {
      const baseTracks = [
        { title: "Neon Nights", artist: "Luna Wave", cover: "" },
        { title: "Golden Hour", artist: "Kygo & Sasha", cover: "" },
        { title: "Deep Focus", artist: "Study Beats", cover: "" },
        { title: "Summer Vibes", artist: "Calvin Harris", cover: "" },
        { title: "Midnight City", artist: "M83", cover: "" },
        { title: "Blinding Lights", artist: "The Weeknd", cover: "" }
      ];

      const extraTracks = [
        { title: "Levitating", artist: "Dua Lipa", cover: "" },
        { title: "Shape of You", artist: "Ed Sheeran", cover: "" },
        { title: "Industry Baby", artist: "Lil Nas X", cover: "" },
        { title: "Peaches", artist: "Justin Bieber", cover: "" }
      ];

      let currentTracks = [...baseTracks];
      const tracksContainer = document.getElementById('tracksContainer');
      const showMoreBtn = document.getElementById('showMoreBtn');

      function renderTracks(trackList) {
        if (!tracksContainer) return;
        tracksContainer.innerHTML = '';
        trackList.forEach(track => {
          const card = document.createElement('div');
          card.className = 'track-card';
          card.innerHTML = `
            <div class="track-cover">${track.cover}</div>
            <div class="track-title">${track.title}</div>
            <div class="track-artist">${track.artist}</div>
            <button class="play-btn">▶ Слушать</button>
          `;
          tracksContainer.appendChild(card);
        });
      }

      renderTracks(currentTracks);

      showMoreBtn.addEventListener('click', () => {
      
        currentTracks = [...currentTracks, ...extraTracks];
        renderTracks(currentTracks);
        showMoreBtn.style.display = 'none';
      });

      const themeToggle = document.getElementById('themeToggle');
      const htmlElement = document.documentElement;

      function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateToggleText(theme);
      }

      function updateToggleText(theme) {
        if (themeToggle) {
          themeToggle.innerHTML = theme === 'dark' ? '☀️ Светлая' : '🌙 Тёмная';
        }
      }

      const savedTheme = localStorage.getItem('theme') || 'light';
      setTheme(savedTheme);

      themeToggle.addEventListener('click', () => {
        const current = htmlElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
      });

      const contactForm = document.getElementById('contactForm');
      const emailInput = document.getElementById('email');
      const emailError = document.getElementById('emailError');
      const nameInput = document.getElementById('name');
      const messageInput = document.getElementById('message');

      function validateEmail(email) {
        return re.test(email);
      }

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        if (emailError) emailError.textContent = '';

        const emailValue = emailInput.value.trim();
        if (!validateEmail(emailValue)) {
          if (emailError) emailError.textContent = 'Введите корректный email ';
          isValid = false;
        }

        if (!isValid) return;

    
        const formData = {
          name: nameInput.value.trim(),
          email: emailValue,
          message: messageInput.value.trim()
        };
        console.log('Данные:', formData);
        contactForm.reset();
      });

      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          const href = this.getAttribute('href');
          if (href === '#') return;
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });

    })();
