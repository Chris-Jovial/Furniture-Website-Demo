/* OK Dallas Furniture interactions */
const CONTACT = {
  whatsapp: "https://wa.me/2348103462839",
  email: "mailto:ohuchechristian82@gmail.com"
};

// Change this one value to adjust the typewriter speed (milliseconds per character).
const TYPE_SPEED_MS = 50;

document.addEventListener("DOMContentLoaded", () => {
  const whatsappUrl = CONTACT.whatsapp;
  const emailUrl = CONTACT.email;

  // Central contact links: header, footer, modal and image actions all use CONTACT above.
  document.querySelectorAll("[data-whatsapp]").forEach(link => link.href = whatsappUrl);
  document.querySelectorAll("[data-email]").forEach(link => link.href = emailUrl);
  document.querySelectorAll("[data-phone]").forEach(link => link.href = whatsappUrl);
  document.querySelectorAll("[data-modal-whatsapp]").forEach(link => link.href = whatsappUrl);
  document.querySelectorAll("[data-modal-email]").forEach(link => link.href = emailUrl);
  document.getElementById("year").textContent = new Date().getFullYear();

  // Add contact actions to every photo, with the product/section name pre-filled in WhatsApp.
  document.querySelectorAll(".photo-frame").forEach((frame, index) => {
    const label = frame.closest(".product-card")?.querySelector("h3")?.textContent.trim()
      || frame.closest(".room-card")?.querySelector(".room-card-label span")?.textContent.trim()
      || frame.querySelector("img")?.alt
      || "OK Dallas Furniture";
    // Put the product name at the lower-left of its photograph.
    const productTitle = frame.closest(".product-card")?.querySelector("h3")?.textContent.trim();
    if (productTitle && !frame.querySelector(".photo-title")) {
      const titleOverlay = document.createElement("span");
      titleOverlay.className = "photo-title";
      titleOverlay.textContent = productTitle;
      frame.appendChild(titleOverlay);
    }

    const actions = document.createElement("div");
    actions.className = "photo-actions";
    const wa = document.createElement("a");
    wa.className = "photo-action";
    wa.href = `${whatsappUrl}?text=${encodeURIComponent(`Hello, I'm interested in ${label}. Please share more details.`)}`;
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.setAttribute("aria-label", `Ask about ${label} on WhatsApp`);
    wa.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.37L3.4 28.6l6.38-1.67A12.7 12.7 0 1 0 16.02 3.2Zm0 23.1c-1.94 0-3.84-.52-5.5-1.5l-.4-.24-3.78.99 1.01-3.68-.26-.42a10.35 10.35 0 1 1 8.93 4.85Zm5.68-7.75c-.31-.16-1.83-.9-2.12-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-.98 1.2-.18.2-.36.23-.67.08-.31-.16-1.3-.48-2.48-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.16-.18.21-.31.31-.52.1-.2.05-.39-.02-.54-.08-.16-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.04-1.07 2.55s1.1 2.96 1.25 3.16c.15.2 2.16 3.3 5.23 4.63.73.32 1.3.51 1.74.65.73.23 1.4.2 1.92.12.59-.09 1.83-.75 2.09-1.47.26-.72.26-1.34.18-1.47-.08-.13-.28-.2-.59-.36Z"/></svg>';
    const mail = document.createElement("a");
    mail.className = "photo-action";
    mail.href = `${emailUrl}?subject=${encodeURIComponent(`Enquiry about ${label}`)}&body=${encodeURIComponent(`Hello OK Dallas Furniture,\n\nI would like to know more about ${label}.\n\nThank you.`)}`;
    mail.setAttribute("aria-label", `Email about ${label}`);
    mail.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L20 7H4l8 5.2ZM4 17h16V8.8l-8 5.1-8-5.1V17Z"/></svg>';
    actions.append(wa, mail);
    frame.appendChild(actions);

    // Typewriter animation for the photo's own three-line caption.
    const caption = frame.querySelector(".photo-description");
    if (caption) {
      const fullText = caption.dataset.description || "";
      caption.textContent = "";
      let position = 0;
      const typeNext = () => {
        if (position < fullText.length) {
          caption.textContent += fullText.charAt(position++);
          window.setTimeout(typeNext, TYPE_SPEED_MS);
        }
      };
      window.setTimeout(typeNext, 350 + index * 120);
    }

    // Touch devices can tap a photo to reveal the contact icons; tap again to hide.
    frame.addEventListener("click", event => {
      if (event.target.closest(".photo-action") || event.target.closest("a:not(.room-card)")) return;
      if (window.matchMedia("(hover: none)").matches) {
        if (frame.classList.contains("room-card")) event.preventDefault();
        frame.classList.toggle("show-actions");
      }
    });
    frame.addEventListener("keydown", event => {
      if (event.key === "Escape") frame.classList.remove("show-actions");
    });
  });

  // Room filter tabs.
  const filterButtons = document.querySelectorAll(".filter-tab");
  const roomCards = document.querySelectorAll(".room-card");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      roomCards.forEach(card => {
        card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  });

  // Consultation popup.
  const modal = document.getElementById("consultation-modal");
  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modal.querySelector(".modal-close").focus();
  };
  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll("[data-consultation]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      openModal();
    });
  });
  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  // Cookie consent. Choice is stored locally so the bar stays dismissed on later visits.
  const cookieBar = document.getElementById("cookie-bar");
  if (localStorage.getItem("okDallasCookieChoice")) cookieBar.classList.add("is-dismissed");
  ["cookie-accept", "cookie-decline"].forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
      localStorage.setItem("okDallasCookieChoice", id === "cookie-accept" ? "accepted" : "declined");
      cookieBar.classList.add("is-dismissed");
    });
  });

  // Mobile navigation and expandable dropdowns.
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-dropdown > .nav-link").forEach(link => {
    link.addEventListener("click", event => {
      if (window.matchMedia("(max-width: 760px)").matches) {
        const parent = link.parentElement;
        if (parent.querySelector(".dropdown-menu")) {
          event.preventDefault();
          parent.classList.toggle("open");
        }
      }
    });
  });
  nav.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 760px)").matches && !link.parentElement.classList.contains("nav-dropdown")) {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Full-size furniture image viewer: original image is shown with object-fit: contain.
  const viewer = document.getElementById("furniture-lightbox");
  const viewerImage = viewer.querySelector(".lightbox-image");
  const viewerTitle = viewer.querySelector("#lightbox-title");
  const viewerDescription = viewer.querySelector(".lightbox-description");
  const viewerPrice = viewer.querySelector(".lightbox-price");
  const viewerClose = viewer.querySelector(".furniture-lightbox-close");
  const viewerWhatsApp = viewer.querySelector(".lightbox-whatsapp");
  const viewerEmail = viewer.querySelector(".lightbox-email");
  const DISPLAY_PHONE = "+23408000000000";

  const openFurnitureViewer = frame => {
    const image = frame.querySelector("img");
    if (!image) return;
    const product = frame.closest(".product-card");
    const room = frame.closest(".room-card");
    const title = product?.querySelector(".product-meta h3")?.textContent.trim()
      || room?.querySelector(".room-card-label span")?.textContent.trim()
      || image.alt
      || "OK Dallas Furniture";
    const description = frame.querySelector(".photo-description")?.dataset.description
      || product?.querySelector(".product-meta p")?.textContent.trim()
      || "Discover thoughtful furniture, timeless forms and considered details.";
    const priceText = product?.querySelector(".price")?.textContent.trim() || "";

    viewerImage.src = image.currentSrc || image.src;
    viewerImage.alt = image.alt || title;
    viewerTitle.textContent = title;
    viewerDescription.textContent = description;
    viewerPrice.textContent = priceText;
    viewerPrice.hidden = !priceText;
    const message = `Hello OK Dallas Furniture, I'm interested in ${title}. Please share more details.`;
    viewerWhatsApp.href = `${whatsappUrl}?text=${encodeURIComponent(message)}`;
    viewerEmail.href = `${emailUrl}?subject=${encodeURIComponent(`Enquiry about ${title}`)}&body=${encodeURIComponent(message)}`;
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    viewerClose.focus();
  };

  const closeFurnitureViewer = () => {
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    viewerImage.removeAttribute("src");
  };

  document.querySelectorAll(".product-photo, .room-card").forEach(frame => {
    frame.setAttribute("tabindex", "0");
    frame.setAttribute("role", "button");
    frame.addEventListener("click", event => {
      if (event.target.closest(".photo-action")) return;
      event.preventDefault();
      openFurnitureViewer(frame);
    });
    frame.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openFurnitureViewer(frame);
      }
    });
  });

  viewerClose.addEventListener("click", closeFurnitureViewer);
  viewer.addEventListener("click", event => {
    if (event.target === viewer) closeFurnitureViewer();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && viewer.classList.contains("is-open")) closeFurnitureViewer();
  });

});
