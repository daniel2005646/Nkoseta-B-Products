/* =========================================================
   Nkoseta B Products — site scripts
   (mobile menu, product filter, enquiry form, footer year)
   ========================================================= */

(function () {
  "use strict";

  // Business details used by the enquiry form
  var EMAIL = "blessing30maseko@gmail.com";

  // ---------- Footer year ----------
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Mobile menu ----------
  var toggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-navigation");
  if (toggle && mobileNav) {
    function setMenu(open) {
      mobileNav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  // ---------- Product filter (products page) ----------
  var filterBar = document.getElementById("filter-bar");
  if (filterBar) {
    var cards = document.querySelectorAll("#product-grid .product-card");
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var wanted = btn.getAttribute("data-filter");
      filterBar.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      cards.forEach(function (card) {
        card.hidden = !(wanted === "all" || card.getAttribute("data-category") === wanted);
      });
    });
  }

  // ---------- Enquiry form (contact page) ----------
  // HOW EMAIL SENDING WORKS
  // 1) If WEB3FORMS_KEY is filled in, the form is sent straight to your inbox
  //    (free service, see README: "Make the contact form send emails").
  // 2) If it is empty, Gmail opens in a new tab with the enquiry already typed,
  //    so you only press Send there. No email app is needed.
  var WEB3FORMS_KEY = "b1af1f61-4a4b-4383-a152-11ff03fb14f8";                 // <-- paste your Web3Forms access key here
  var WHATSAPP_NUMBER = "27813652488";    // WhatsApp number, no + or spaces

  var form = document.getElementById("enquiry-form");
  if (form) {
    var status = document.getElementById("form-status");
    var emailBtn = document.getElementById("send-email");
    var waBtn = document.getElementById("send-whatsapp");

    function showStatus(text, isError) {
      status.textContent = text;
      status.classList.toggle("error", !!isError);
      status.classList.add("show");
    }
    function collect() {
      var d = new FormData(form);
      var g = function (k) { return String(d.get(k) || "").trim(); };
      return { fullName: g("fullName"), phone: g("phone"), product: g("product"), quantity: g("quantity"), message: g("message") };
    }
    function buildText(v) {
      return [
        "Hello Nkoseta B Products. I would like to make an enquiry.",
        "",
        "Full name: " + v.fullName,
        "Phone number: " + v.phone,
        "Product of interest: " + v.product,
        "Quantity: " + v.quantity,
        "Message: " + v.message
      ].join("\n");
    }

    // Send on WhatsApp
    waBtn.addEventListener("click", function () {
      form.classList.add("was-validated");
      if (!form.reportValidity()) return;
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildText(collect()));
      window.open(url, "_blank", "noopener");
      showStatus("WhatsApp is opening with your enquiry. Press Send there to finish.");
    });

    // Send by email
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.classList.add("was-validated");
      if (!form.reportValidity()) return;

      var v = collect();
      var subject = "Product enquiry \u2014 Nkoseta B Products";

      if (WEB3FORMS_KEY) {
        emailBtn.disabled = true;
        showStatus("Sending your enquiry\u2026");
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: subject,
            from_name: "Nkoseta B Products website",
            name: v.fullName,
            phone: v.phone,
            product: v.product,
            quantity: v.quantity,
            message: v.message,
            botcheck: ""
          })
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (res.success) {
              showStatus("Thank you! Your enquiry was sent. We will contact you soon.");
              form.reset();
              form.classList.remove("was-validated");
            } else {
              showStatus("Sorry, your enquiry could not be sent. Please use the WhatsApp button or call 072 641 1697.", true);
            }
          })
          .catch(function () {
            showStatus("Sorry, there was a connection problem. Please use the WhatsApp button or call 072 641 1697.", true);
          })
          .then(function () { emailBtn.disabled = false; });
        return;
      }

      // No key set: open Gmail in a new tab with everything filled in
      var gmail = "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent(EMAIL) +
        "&su=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(buildText(v));
      window.open(gmail, "_blank", "noopener");
      showStatus("Gmail has opened in a new tab with your enquiry. Press Send there to finish. If nothing opened, use the WhatsApp button.");
    });
  }
})();
/* Make the hero picture fill its block */
.hero-product-stage .hero-product-side {
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;   /* keeps the whole picture visible, no cropping */
  padding: 2rem;         /* breathing room inside the green block */
}
@media (min-width: 640px) {
  .hero-product-stage .hero-product-side { width: 100%; height: 100%; }
}
/* Make the block itself taller */
@media (min-width: 640px) { .hero-product-stage { height: 30rem; } }  /* was 26rem */

/* Move the yellow "Household favourites" badge if it covers the picture */
.hero-product-note { z-index: 1; }
override = """

/* ---------- User tweak: make the hero picture fill its block ---------- */
.hero-product-stage .hero-product-side {
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 2rem;
}
@media (min-width: 640px) {
  .hero-product-stage .hero-product-side { width: 100%; height: 100%; }
  .hero-product-stage { height: 30rem; }
}
.hero-product-note { z-index: 1; }
"""
open("/mnt/agents/output/styles.css","w").write(css + override)
print("saved", len(css+override), "chars")
