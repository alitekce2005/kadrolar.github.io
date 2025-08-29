function checkOrientation() {
      if (window.innerHeight > window.innerWidth) {
        // Portrait ise uyarı göster
        document.getElementById("rotateMessage").style.display = "flex";
        document.getElementById("content").style.display = "none";
      } else {
        // Landscape ise içeriği göster
        document.getElementById("rotateMessage").style.display = "none";
        document.getElementById("content").style.display = "block";
      }
    }

    window.addEventListener("resize", checkOrientation);
    window.addEventListener("load", checkOrientation);
document.querySelectorAll('.team-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                const title = this.querySelector('.team-name-cyber');
                title.classList.add('glitch');
                title.setAttribute('data-text', title.textContent);
            });

            card.addEventListener('mouseleave', function() {
                const title = this.querySelector('.team-name-cyber');
                title.classList.remove('glitch');
            });
        });
    document.querySelectorAll('.team-name-cyber').forEach(title => {
    title.addEventListener('mouseenter', function() {
        this.classList.add('glitch');
        this.setAttribute('data-text', this.textContent);
    });

    title.addEventListener('mouseleave', function() {
        this.classList.remove('glitch');
    });
});
    const scrollerItems = document.querySelectorAll('.scroller-item');
const totalWidth = scrollerTrack.scrollWidth;
    const totalItems = scrollerItems.length;
const duration = 50; // Toplam süre (saniye)
const delay = duration / totalItems; // Her bir takım için gecikme süresi

scrollerItems.forEach((item, index) => {
  item.style.animation = `fadeIn ${delay}s linear ${index * delay}s forwards`;
});

// CSS'de fadeIn animasyonunu tanımlayın
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
`;
document.head.appendChild(style);

    // Örnek: Kaydırma hızını artırmak için
    document.querySelectorAll('.scroller-track').forEach(track => {
      track.style.animationDuration = '30s';
    });

    // Örnek ses efekti (opsiyonel)
    document.querySelectorAll('.cyber-vertical-animation').forEach(anim => {
      anim.addEventListener('mouseenter', () => {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-jump-coin-216.mp3');
        audio.volume = 0.3;
        audio.play();
      });
    });
    // Random glitch effect on page load
    function randomGlitch() {
      const titles = document.querySelectorAll('.team-name-cyber');
      const randomTitle = titles[Math.floor(Math.random() * titles.length)];

      randomTitle.classList.add('glitch');
      randomTitle.setAttribute('data-text', randomTitle.textContent);

      setTimeout(() => {
        randomTitle.classList.remove('glitch');
      }, 2000);
    }

    // Trigger random glitch every 10 seconds
    setInterval(randomGlitch, 5000);

    // Scan line animation
    function createScanLine() {
      const scanLine = document.createElement('div');
      scanLine.style.position = 'fixed';
      scanLine.style.top = '0';
      scanLine.style.left = '0';
      scanLine.style.width = '100%';
      scanLine.style.height = '2px';
      scanLine.style.background = 'rgba(0,255,255,0.6)';
      scanLine.style.zIndex = '1000';
      scanLine.style.pointerEvents = 'none';

      document.body.appendChild(scanLine);

      let position = 0;
      const animate = () => {
        position += 3;
        scanLine.style.top = position + 'px';

        if (position < window.innerHeight) {
          requestAnimationFrame(animate);
        } else {
          document.body.removeChild(scanLine);
        }
      };

      animate();
    }

    // Create scan line every 15 seconds
    setInterval(createScanLine, 15000);

    // Typing effect for cyber elements
    function typeWriter(element, text, speed = 50) {
      element.textContent = '';
      let i = 0;

      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        }
      }

      type();
    }

    // Apply typing effect on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const originalText = element.textContent;
          typeWriter(element, originalText, 30);
          observer.unobserve(element);
        }
      });
    });

    document.querySelectorAll('.squad-title').forEach(title => {
      observer.observe(title);
    });

    // Açılır-Kapanır Menü Fonksiyonu
    function toggleDropdown() {
      document.getElementById("teamDropdown").classList.toggle("show");
    }
    
    // Dışarı tıklandığında menüyü kapat
    window.onclick = function(event) {
      if (!event.target.matches('.dropdown-btn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
          var openDropdown = dropdowns[i];
          if (openDropdown.classList.contains('show')) {
            openDropdown.classList.remove('show');
          }
        }
      }
    }
    
    // Takım linklerine tıklandığında ilgili takıma kaydır
    document.querySelectorAll('.dropdown-content a').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
        document.getElementById("teamDropdown").classList.remove("show");
      });
    });
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    });
    
    // TIKLANDIĞINDA EN ÜSTE GİT
    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      
      // Butona tıklandığında ekstra bir efekt
      this.style.transform = 'scale(1.2)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 300);
    });
    
    // Cyberpunk temasına uygun hover efekti
    backToTopBtn.addEventListener('mouseenter', function() {
      this.style.background = 'linear-gradient(135deg, rgba(0,255,255,0.9), rgba(255,0,255,0.9))';
    });
    
    backToTopBtn.addEventListener('mouseleave', function() {
      this.style.background = 'linear-gradient(135deg, rgba(0,255,255,0.7), rgba(255,0,255,0.7))';
    });
    