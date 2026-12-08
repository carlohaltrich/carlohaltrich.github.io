/* ---------- SETTINGS: edit these ---------- */
const SITE_TITLE = "carlo haltrich";        // <-- the title shown top left on every page
const HOME_LINK  = "content.html";        // where clicking the title goes

const CONTACT_TEXT = "contact";         // text on the contact button
const CONTACT_LINK = "mailto:carlo.anghel.haltrich@gmail.com";    // where the contact button goes
const CONTACT_POSITION = "right";       // "right" = top right corner, "left" = next to the title

const TITLE_COLOR = "#ffffff";
const TITLE_SIZE  = "1.5rem";
const HEADER_PADDING = "1.5rem 2rem";   // space around the header (top/bottom, left/right)
/* ------------------------------------------ */

(function () {
  const style = document.createElement("style");
  style.textContent = `
    .site-header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      padding: ${HEADER_PADDING};
      z-index: 1000;
      display: flex;
      align-items: center;
      gap: 1.75rem;
      font-family: "obviously-variable", Helvetica, Arial, sans-serif;
      pointer-events: none;   /* header floats over the page without blocking it */
      isolation: isolate;
    }   
    .site-header::before {
      content: "";
      position: fixed;
      inset: 0 0 auto;
      height: 6rem;
      z-index: -1;
      pointer-events: none;
      background: linear-gradient(
        to bottom,
         rgba(0, 0, 0, 0.38) 0%,
         rgba(0, 0, 0, 0.22) 35%,
         rgba(0, 0, 0, 0.08) 70%,
         rgba(0, 0, 0, 0.02) 90%,
         rgba(0, 0, 0, 0) 100%
      );
    }
    .site-header a {
      pointer-events: auto;   /* but the links themselves are clickable */
      color: ${TITLE_COLOR};
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
    }
    .site-header a:focus-visible { outline: 3px solid ${TITLE_COLOR}; outline-offset: 4px; }

    .site-title {
      text-decoration: none;
      font-size: 2.5rem;
      font-weight: 100;
      letter-spacing: 0.04em;
    }
    .site-title:hover { opacity: 0.75; }

        .site-contact {
      padding: 0.45rem 1.1rem;
      border: 2px solid transparent;
      background: transparent;
      font-size: 1.5rem;
      letter-spacing: 0.04em;
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 0.3em;
      text-shadow: none;
      transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    }
    .site-contact:hover,
    .site-contact:focus-visible {
      border-color: ${TITLE_COLOR};
      background: ${TITLE_COLOR};
      color: #111;
      text-decoration: none;
    }
    .site-contact.right { margin-left: auto; }

    .mobile-break { display: none; }

    @media (max-width: 700px) {
      .site-header { padding: 0.9rem 1rem; gap: 0.8rem; }
      .site-header::before { height: 13rem; }
      .site-title { font-size: 1.8rem !important; }
      .site-contact { font-size: 1rem; padding: 0.3rem 0.7rem; }
      .mobile-break { display: block; }
    }
  `;
  document.head.appendChild(style);

  const header = document.createElement("header");
  header.className = "site-header";

  const title = document.createElement("a");
  title.className = "site-title";
  title.href = HOME_LINK;
  title.innerHTML = 'carlo<br class="mobile-break">haltrich';

  const contact = document.createElement("a");
  contact.className = "site-contact" + (CONTACT_POSITION === "right" ? " right" : "");
  contact.href = CONTACT_LINK;
  contact.textContent = CONTACT_TEXT;

  header.appendChild(title);
  header.appendChild(contact);
  document.body.prepend(header);

  document.title = SITE_TITLE;      // also sets the browser tab title
})();
