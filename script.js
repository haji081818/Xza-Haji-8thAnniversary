// PURPLE LOADING ANIMATION ON PAGE LOAD
function initializeLoadingAnimation() {
  // Create loading overlay
  const loader = document.createElement("div");
  loader.id = "loadingOverlay";
  loader.innerHTML = `
    <div class="loader-content">
      <div class="loader-hearts">
        <span class="heart heart-1">💜</span>
        <span class="heart heart-2">💜</span>
        <span class="heart heart-3">💜</span>
      </div>
      <h2 class="loader-text">Our Love Story</h2>
      <p class="loader-subtext">8 Years of Love & Memories</p>
    </div>
  `;
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #8b5cf6 0%, #c084fc 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    font-family: system-ui, -apple-system, sans-serif;
  `;

  document.body.appendChild(loader);

  // Add CSS animations
  const style = document.createElement("style");
  style.textContent = `
    #loadingOverlay {
      animation: fadeOut 0.8s ease forwards;
      animation-delay: 2s;
    }

    @keyframes fadeOut {
      from {
        opacity: 1;
        visibility: visible;
      }
      to {
        opacity: 0;
        visibility: hidden;
      }
    }

    .loader-content {
      text-align: center;
      color: #fff;
    }

    .loader-hearts {
      font-size: 4rem;
      margin-bottom: 30px;
      display: flex;
      justify-content: center;
      gap: 20px;
    }

    .heart {
      display: inline-block;
      animation: heartBeat 1.2s ease-in-out infinite;
    }

    .heart-1 {
      animation-delay: 0s;
    }

    .heart-2 {
      animation-delay: 0.2s;
    }

    .heart-3 {
      animation-delay: 0.4s;
    }

    @keyframes heartBeat {
      0%, 100% {
        transform: scale(1);
      }
      25% {
        transform: scale(1.3);
      }
      50% {
        transform: scale(1);
      }
    }

    .loader-text {
      font-size: 2.5rem;
      font-weight: 900;
      margin: 0;
      margin-bottom: 10px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
      letter-spacing: -1px;
    }

    .loader-subtext {
      font-size: 1.1rem;
      margin: 0;
      font-weight: 400;
      opacity: 0.95;
      letter-spacing: 1px;
    }

    /* Fade in body content */
    body {
      animation: fadeInBody 0.8s ease forwards;
      animation-delay: 2s;
    }

    @keyframes fadeInBody {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  // Remove loader after animation
  setTimeout(() => {
    loader.remove();
  }, 3000);
}

// Initialize loading animation on page load
document.addEventListener("DOMContentLoaded", () => {
  initializeLoadingAnimation();
});

// SURPRISE CARD SCROLL FIX
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseCard = document.getElementById("surpriseCard");

if (surpriseBtn && surpriseCard) {
  surpriseBtn.addEventListener("click", () => {
    const isVisible = surpriseCard.classList.contains("show");

    if (isVisible) {
      surpriseCard.classList.remove("show");
      surpriseBtn.textContent = "Click to View Surprise";
      surpriseBtn.setAttribute("aria-expanded", "false");
      return;
    }

    surpriseCard.classList.add("show");
    surpriseBtn.textContent = "Hide Surprise";
    surpriseBtn.setAttribute("aria-expanded", "true");

    // Scroll to letter section - stops at "To my love,"
    setTimeout(() => {
      const letterSection = document.getElementById("letter");
      if (letterSection) {
        letterSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 200);
  });
}
