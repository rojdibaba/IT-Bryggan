document.addEventListener('DOMContentLoaded', () => {

    document.addEventListener('click', (event) => {
        
        const trigger = event.target.closest('[data-js-action]');
        
        // Om användaren klickade någon annanstans än på våra knappar, gör ingenting
        if (!trigger) return; 

        const action = trigger.getAttribute('data-js-action');
        const targetId = trigger.getAttribute('data-js-target');

        // Logik för att öppna/stänga mobilmenyn
        if (action === 'toggle') {
            const nav = document.querySelector('.main-nav[data-js-target="' + targetId + '"]');
            const isOpen = trigger.getAttribute('aria-expanded') === 'true';
            if (nav) {
                nav.classList.toggle('main-nav--open', !isOpen);
                trigger.setAttribute('aria-expanded', String(!isOpen));
                trigger.dataset.menuState = isOpen ? 'closed' : 'open';
            }
        }

        // Logik för att ÖPPNA modalen
        if (action === 'open-modal') {
            const modal = document.getElementById(targetId);
            if (modal) {
                modal.showModal(); 
                document.body.style.overflow = 'hidden'; 
            }
        }

        // Logik för att STÄNGA modalen
        if (action === 'close-modal') {
            const modal = document.getElementById(targetId);
            if (modal) {
                modal.close();
                document.body.style.overflow = ''; 
            }
        }

        // Logik för att FÄLLA UT / DÖLJA kundomdömen på referenser.html
        if (action === 'expand-case') {
            const detailsId = trigger.getAttribute('aria-controls');
            const detailsBox = document.getElementById(detailsId);

            if (detailsBox) {
                const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
                detailsBox.hidden = isExpanded;
                trigger.setAttribute('aria-expanded', String(!isExpanded));
                trigger.textContent = isExpanded ? 'Läs hela kundomdömet' : 'Dölj kundomdömet';
            }
        }

        if (action === 'carousel-tab') {
            const targetId = trigger.dataset.jsTarget;
            const targetCard = document.getElementById(targetId);
            const track = document.querySelector('[data-js-target="reference-track"]');
            if (!targetCard || !track) return;

            // Glid enbart i sidled till valt kort (ingen vertikal scroll)
            track.scrollTo({
                left: targetCard.offsetLeft,
                behavior: 'smooth'
            });

            // Uppdatera aktiv flik i menyn
            const allTabs = document.querySelectorAll('[data-js-action="carousel-tab"]');
            allTabs.forEach((tab) => {
                const isActive = tab === trigger;
                tab.classList.toggle('reference-carousel__tab--active', isActive);
                tab.setAttribute('aria-pressed', String(isActive));
            });
        }
    });

    // Uppdatera aktiv flik automatiskt när användaren sveper manuellt
const referenceTrack = document.querySelector('[data-js-target="reference-track"]');
if (referenceTrack) {
  const cards = referenceTrack.querySelectorAll('.reference-card');
  const tabs = document.querySelectorAll('[data-js-action="carousel-tab"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const activeId = entry.target.id;
        tabs.forEach((tab) => {
          const isActive = tab.dataset.jsTarget === activeId;
          tab.classList.toggle('reference-carousel__tab--active', isActive);
          tab.setAttribute('aria-pressed', String(isActive));
        });
      });
    },
    {
      root: referenceTrack,
      threshold: 0.6
    }
  );

  cards.forEach((card) => observer.observe(card));
}


    // Stänger modalen om användaren klickar utanför rutan
    const modals = document.querySelectorAll('.project-modal');
    modals.forEach(modal => {
        modal.addEventListener('click', (event) => {
            const rect = modal.getBoundingClientRect();
            const isInDialog = (rect.top <= event.clientY && event.clientY <= rect.top + rect.height
              && rect.left <= event.clientX && event.clientX <= rect.left + rect.width);
            
            if (!isInDialog) {
                modal.close();
                document.body.style.overflow = '';
            }
        });
    });

    // KONTAKTMETOD (TELEFON / E-POST)
    const contactRadios = document.querySelectorAll('input[name="contact_method"]');
    const phoneFieldset = document.querySelector('[data-js-target="phone-fieldset"]');
    const phoneInput = document.getElementById('phone');

    if (contactRadios.length > 0 && phoneFieldset && phoneInput) {
        contactRadios.forEach((radio) => {
            radio.addEventListener('change', () => {
                if (radio.value === 'Telefon' && radio.checked) {
                    phoneFieldset.hidden = false;
                    phoneInput.required = true;
                    phoneInput.focus();
                } else if (radio.value === 'E-post' && radio.checked) {
                    phoneFieldset.hidden = true;
                    phoneInput.required = false;
                    phoneInput.value = '';
                }
            });
        });
    }

    // FORMULÄRVALIDERING PÅ KONTAKTSIDAN
    const contactForm = document.querySelector('[data-js-action="validate-form"]');
    const feedbackElement = document.querySelector('[data-js-target="form-feedback"]');

    if (contactForm && feedbackElement) {
        contactForm.addEventListener('submit', (event) => {
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            const selectedMethod = document.querySelector('input[name="contact_method"]:checked');

            let errorMessage = '';

            if (!nameInput.value.trim()) {
                errorMessage = 'Du måste fylla i ditt namn.';
            } else if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
                errorMessage = 'Vänligen ange en giltig e-postadress.';
            } else if (selectedMethod && selectedMethod.value === 'Telefon' && (!phoneInput || !phoneInput.value.trim())) {
                errorMessage = 'Du har valt telefonkontakt och måste ange ett telefonnummer.';
            } else if (messageInput.value.trim().length < 10) {
                errorMessage = 'Meddelandet måste vara minst 10 tecken långt.';
            }

            if (errorMessage !== '') {
                event.preventDefault();
                feedbackElement.textContent = errorMessage;
            } else {
                feedbackElement.textContent = '';
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector('[data-js-action="toggle-theme"]');
  const root = document.documentElement;

  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const setTheme = (theme) => {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (toggleBtn) {
        toggleBtn.textContent = "Ljust läge";
        toggleBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      root.removeAttribute("data-theme");
      if (toggleBtn) {
        toggleBtn.textContent = "Mörkt läge";
        toggleBtn.setAttribute("aria-pressed", "false");
      }
    }
    localStorage.setItem("theme", theme);
  };

  if (savedTheme) {
    setTheme(savedTheme);
  } else if (prefersDark) {
    setTheme("dark");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      setTheme(isDark ? "light" : "dark");
    });
  }
});