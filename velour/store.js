/* Effortless · Velour — Self-contained UK Glueless Wig Store Engine (Local Sandbox) */
(function () {
  "use strict";

  const STORAGE_KEY = "effortless_store_velour_v1";
  const FILTER_KEY = STORAGE_KEY + "_filters";
  const SHORTLIST_KEY = STORAGE_KEY + "_shortlist";

  const PRODUCTS = [
    {
      id: "1",
      slug: "bone-straight",
      name: "Bone Straight",
      collection: "Straight",
      colour: "HD 13x4",
      basePrice: 34500,
      salonPrice: 62000,
      defaultLength: "22",
      baseDensity: "180%",
      img: "assets/bone-straight.webp",
      detailImg: "assets/lace-craft.webp",
      alt: "Black model wearing the 22-inch Bone Straight glueless wig",
      detailAlt: "Close-up of pre-plucked HD Swiss lace hairline on a Black model",
      summary: "Glass-smooth raw straight strands with a natural melt and fluid movement.",
      unavailableSizes: ["26"]
    },
    {
      id: "2",
      slug: "blunt-bob",
      name: "Blunt Short Bob",
      collection: "Straight",
      colour: "HD 13x4",
      basePrice: 28500,
      salonPrice: 51000,
      defaultLength: "22",
      baseDensity: "150%",
      img: "assets/blunt-bob.webp",
      detailImg: "assets/lace-craft.webp",
      alt: "Black model wearing the Blunt Short Bob glueless wig",
      detailAlt: "Close-up of pre-plucked HD Swiss lace hairline on a Black model",
      summary: "Crisp architectural bob cut for zero-effort everyday polish.",
      unavailableSizes: []
    },
    {
      id: "3",
      slug: "deep-curly",
      name: "Deep Curly",
      collection: "Curly & Wave",
      colour: "HD 13x4",
      basePrice: 36500,
      salonPrice: 66000,
      defaultLength: "22",
      baseDensity: "180%",
      img: "assets/deep-curly.webp",
      detailImg: "assets/lace-craft.webp",
      alt: "Black model wearing the Deep Curly glueless wig",
      detailAlt: "Close-up of pre-plucked HD Swiss lace hairline on a Black model",
      summary: "Defined spring curls that bounce back cleanly after misting.",
      unavailableSizes: []
    },
    {
      id: "4",
      slug: "body-wave",
      name: "Body Wave",
      collection: "Curly & Wave",
      colour: "HD 13x4",
      basePrice: 35500,
      salonPrice: 64000,
      defaultLength: "22",
      baseDensity: "180%",
      img: "assets/body-wave.webp",
      detailImg: "assets/lace-craft.webp",
      alt: "Black model wearing the Body Wave glueless wig",
      detailAlt: "Close-up of pre-plucked HD Swiss lace hairline on a Black model",
      summary: "Soft sculptural S-waves that hold sleek bends or brush out plush.",
      unavailableSizes: []
    },
    {
      id: "5",
      slug: "kinky-straight",
      name: "Kinky Straight",
      collection: "Straight",
      colour: "HD 13x4",
      basePrice: 37500,
      salonPrice: 69000,
      defaultLength: "22",
      baseDensity: "180%",
      img: "assets/kinky-straight.webp",
      detailImg: "assets/lace-craft.webp",
      alt: "Black model wearing the Kinky Straight glueless wig",
      detailAlt: "Close-up of pre-plucked HD Swiss lace hairline on a Black model",
      summary: "Authentic blown-out natural texture with soft believable volume.",
      unavailableSizes: []
    },
    {
      id: "6",
      slug: "loose-deep-wave",
      name: "Loose Deep Wave",
      collection: "Curly & Wave",
      colour: "HD 13x6",
      basePrice: 44500,
      salonPrice: 79000,
      defaultLength: "22",
      baseDensity: "200%",
      img: "assets/loose-deep-wave.webp",
      detailImg: "assets/lace-craft.webp",
      alt: "Black model wearing the Loose Deep Wave glueless wig",
      detailAlt: "Close-up of pre-plucked HD Swiss lace hairline on a Black model",
      summary: "Cascading water-wave fullness on a wide 13x6 HD parting space.",
      unavailableSizes: ["26"]
    }
  ];

  const SIZES = {
    "18": { label: '18"', delta: -2000 },
    "22": { label: '22"', delta: 0 },
    "26": { label: '26"', delta: 4500 }
  };

  const FINISHES = {
    natural: { label: "180% Natural", delta: 0 },
    couture: { label: "200% Couture", delta: 4500 }
  };

  const DELIVERY = {
    standard: { label: "Standard UK Tracked (2 to 3 working days)", pence: 0 },
    express: { label: "Next-Day Royal Mail Special Delivery", pence: 900 }
  };

  function gbp(pence) {
    const pounds = Math.floor(pence / 100);
    const rem = Math.abs(pence % 100);
    return rem ? "£" + pounds + "." + String(rem).padStart(2, "0") : "£" + pounds;
  }

  function unitPence(product, size, finish) {
    const s = SIZES[size] || SIZES["22"];
    const f = FINISHES[finish] || FINISHES.natural;
    return product.basePrice + s.delta + f.delta;
  }

  function variantText(size, finish) {
    const s = SIZES[size] || SIZES["22"];
    const f = FINISHES[finish] || FINISHES.natural;
    return s.label + " · " + f.label;
  }

  function byId(id) {
    return PRODUCTS.find((p) => p.id === String(id)) || PRODUCTS[0];
  }

  function defaultState() {
    return { cart: [], code: "", delivery: "standard", orders: [], lastRemoved: null };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (_e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {}
    syncBagBadges(state);
  }

  function loadShortlist() {
    try {
      const raw = localStorage.getItem(SHORTLIST_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_e) {
      return [];
    }
  }

  function saveShortlist(list) {
    try {
      localStorage.setItem(SHORTLIST_KEY, JSON.stringify(list));
    } catch (_e) {}
  }

  function loadFilters() {
    try {
      const raw = sessionStorage.getItem(FILTER_KEY);
      return raw ? JSON.parse(raw) : { search: "", collection: "", colour: "", sort: "featured" };
    } catch (_e) {
      return { search: "", collection: "", colour: "", sort: "featured" };
    }
  }

  function saveFilters(f) {
    try {
      sessionStorage.setItem(FILTER_KEY, JSON.stringify(f));
    } catch (_e) {}
  }

  function computeTotals(state) {
    const subtotal = state.cart.reduce((sum, item) => {
      const prod = byId(item.id);
      return sum + unitPence(prod, item.size, item.finish) * item.qty;
    }, 0);
    const discount = state.code === "EFFORTLESS10" ? Math.floor(subtotal / 10) : 0;
    const shipping = state.cart.length ? (DELIVERY[state.delivery] || DELIVERY.standard).pence : 0;
    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, discount, shipping, total };
  }

  function syncBagBadges(state) {
    const count = state.cart.reduce((acc, item) => acc + item.qty, 0);
    document.querySelectorAll("[data-bag-count]").forEach((el) => {
      el.textContent = String(count);
    });
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initCollection() {
    const grid = document.querySelector("[data-shop='results']");
    if (!grid) return;

    const searchEl = document.querySelector("[data-shop='search']");
    const colEl = document.querySelector("[data-shop='collection']");
    const laceEl = document.querySelector("[data-shop='colour']");
    const sortEl = document.querySelector("[data-shop='sort']");
    const countText = document.getElementById("results-summary");
    const emptyBox = document.getElementById("empty-results");
    const clearBtn = document.getElementById("clear-filters-btn");
    const compareBtn = document.querySelector("[data-shop='compare']");
    const compareModal = document.querySelector("[data-shop='comparison']");
    const compareGrid = document.getElementById("comparison-grid");
    const compareClose = document.querySelector("[data-shop='compare-close']");

    const params = new URLSearchParams(location.search);
    const saved = loadFilters();
    const filters = {
      search: params.has("search") ? params.get("search") : (params.get("restore") ? saved.search : ""),
      collection: params.has("collection") ? params.get("collection") : (params.get("restore") ? saved.collection : ""),
      colour: params.has("colour") ? params.get("colour") : (params.get("restore") ? saved.colour : ""),
      sort: params.has("sort") ? params.get("sort") : (params.get("restore") ? saved.sort : "featured")
    };
    if (params.get("restore")) {
      saveFilters(filters);
    } else if (!params.toString() && (saved.search || saved.collection || saved.colour || (saved.sort && saved.sort !== "featured"))) {
      Object.assign(filters, saved);
    }

    searchEl.value = filters.search;
    colEl.value = filters.collection;
    laceEl.value = filters.colour;
    sortEl.value = filters.sort;

    let shortlist = loadShortlist();

    function updateCompareButton() {
      if (!compareBtn) return;
      compareBtn.textContent = "Compare shortlist (" + shortlist.length + ")";
      compareBtn.disabled = shortlist.length === 0;
    }

    function renderComparison() {
      if (!compareGrid) return;
      const items = shortlist.map((id) => byId(id));
      compareGrid.innerHTML = items.map((p) => {
        return `<article class="compare-card">
          <img src="${esc(p.img)}" alt="${esc(p.alt)}" width="440" height="586">
          <h3>${esc(p.name)}</h3>
          <dl class="shop-specs">
            <div><dt>Direct</dt><dd>${gbp(p.basePrice)}</dd></div>
            <div><dt>Salon Eq.</dt><dd>${gbp(p.salonPrice)}</dd></div>
            <div><dt>Length</dt><dd>${esc(p.defaultLength)}" · ${esc(p.baseDensity)}</dd></div>
            <div><dt>Lace</dt><dd>${esc(p.colour)}</dd></div>
          </dl>
          <div class="compare-actions">
            <a class="shop-btn shop-btn--primary" href="product.html?id=${esc(p.id)}">Inspect unit</a>
            <button type="button" class="shop-btn shop-btn--ghost" data-shop="compare-remove" data-remove-id="${esc(p.id)}">Remove</button>
          </div>
        </article>`;
      }).join("");

      compareGrid.querySelectorAll("[data-shop='compare-remove']").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-remove-id");
          shortlist = shortlist.filter((x) => x !== id);
          saveShortlist(shortlist);
          updateCompareButton();
          renderResults();
          if (shortlist.length === 0) {
            compareModal.hidden = true;
            compareBtn.focus();
          } else {
            renderComparison();
          }
        });
      });
    }

    function renderResults() {
      const q = searchEl.value.trim().toLowerCase();
      const col = colEl.value;
      const lace = laceEl.value;
      const sort = sortEl.value;
      saveFilters({ search: searchEl.value, collection: col, colour: lace, sort });

      let list = PRODUCTS.filter((p) => {
        if (col && p.collection !== col) return false;
        if (lace && p.colour !== lace) return false;
        if (q) {
          const hay = (p.name + " " + p.collection + " " + p.colour + " " + p.summary).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (sort === "high") list = list.slice().sort((a, b) => b.basePrice - a.basePrice);
      if (sort === "low") list = list.slice().sort((a, b) => a.basePrice - b.basePrice);

      grid.setAttribute("data-total", String(list.length));
      if (countText) {
        countText.textContent = list.length === 1 ? "Showing 1 base unit" : "Showing " + list.length + " base units";
      }
      if (emptyBox) emptyBox.hidden = list.length > 0;

      grid.innerHTML = list.map((p) => {
        const savedShort = shortlist.includes(p.id);
        return `<article class="catalog-card">
          <a class="catalog-card__link" href="product.html?id=${esc(p.id)}"
             data-shop="result"
             data-id="${esc(p.id)}"
             data-collection="${esc(p.collection)}"
             data-colour="${esc(p.colour)}"
             data-price="${p.basePrice}">
            <div class="catalog-card__media">
              <img src="${esc(p.img)}" alt="${esc(p.alt)}" width="1100" height="1467">
            </div>
            <div class="catalog-card__body">
              <div class="catalog-card__meta">
                <span>${esc(p.collection)} · ${esc(p.defaultLength)}"</span>
                <span>${esc(p.colour)} · ${esc(p.baseDensity)}</span>
              </div>
              <h2 class="catalog-card__title">${esc(p.name)}</h2>
              <p class="catalog-card__desc">${esc(p.summary)}</p>
              <div class="catalog-card__pricing">
                <strong class="catalog-card__price">${gbp(p.basePrice)}</strong>
                <span class="catalog-card__salon">${gbp(p.salonPrice)} UK salon</span>
              </div>
            </div>
          </a>
          <div class="catalog-card__foot">
            <button type="button" class="shop-btn shop-btn--ghost shop-btn--sm"
                    data-shop="shortlist"
                    data-shortlist-id="${esc(p.id)}"
                    aria-pressed="${savedShort ? "true" : "false"}">
              ${savedShort ? "Shortlisted ✓" : "Shortlist"}
            </button>
            <a class="shop-btn shop-btn--primary shop-btn--sm" href="product.html?id=${esc(p.id)}">Configure →</a>
          </div>
        </article>`;
      }).join("");

      grid.querySelectorAll("[data-shop='shortlist']").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-shortlist-id");
          if (shortlist.includes(id)) {
            shortlist = shortlist.filter((x) => x !== id);
          } else {
            shortlist = shortlist.concat([id]);
          }
          saveShortlist(shortlist);
          btn.setAttribute("aria-pressed", shortlist.includes(id) ? "true" : "false");
          btn.textContent = shortlist.includes(id) ? "Shortlisted ✓" : "Shortlist";
          updateCompareButton();
        });
      });

      updateCompareButton();
    }

    searchEl.addEventListener("input", renderResults);
    colEl.addEventListener("change", renderResults);
    laceEl.addEventListener("change", renderResults);
    sortEl.addEventListener("change", renderResults);

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchEl.value = "";
        colEl.value = "";
        laceEl.value = "";
        sortEl.value = "featured";
        renderResults();
        searchEl.focus();
      });
    }

    if (compareBtn && compareModal) {
      compareBtn.addEventListener("click", () => {
        renderComparison();
        compareModal.hidden = false;
        if (compareClose) compareClose.focus();
      });
    }
    if (compareClose && compareModal) {
      compareClose.addEventListener("click", () => {
        compareModal.hidden = true;
        if (compareBtn) compareBtn.focus();
      });
    }

    renderResults();
  }

  function initProduct() {
    const root = document.getElementById("product-stage");
    if (!root) return;

    const params = new URLSearchParams(location.search);
    const product = byId(params.get("id") || "1");
    let selectedSize = SIZES[params.get("size")] ? params.get("size") : "22";
    let selectedFinish = FINISHES[params.get("finish")] ? params.get("finish") : "natural";
    let showingDetail = false;

    const titleEl = document.getElementById("product-title");
    const descEl = document.getElementById("product-desc");
    const salonEl = document.getElementById("product-salon");
    const metaEl = document.getElementById("product-meta");
    const imgEl = document.getElementById("product-img");
    const detailBtn = document.querySelector("[data-shop='detail']");
    const firstPriceEl = document.querySelector("[data-shop='first-price']");
    const priceEl = document.querySelector("[data-shop='price']");
    const availEl = document.querySelector("[data-shop='availability']");
    const addBtn = document.querySelector("[data-shop='add']");
    const returnLink = document.querySelector("[data-shop='return-results']");
    const capEl = document.getElementById("product-cap");
    const partEl = document.getElementById("product-part");
    const noteEl = document.getElementById("product-note");

    if (returnLink) {
      const f = loadFilters();
      const qs = new URLSearchParams();
      qs.set("restore", "1");
      if (f.search) qs.set("search", f.search);
      if (f.collection) qs.set("collection", f.collection);
      if (f.colour) qs.set("colour", f.colour);
      if (f.sort && f.sort !== "featured") qs.set("sort", f.sort);
      returnLink.href = "collection.html?" + qs.toString();
    }

    if (titleEl) titleEl.textContent = product.name;
    if (descEl) descEl.textContent = product.summary;
    if (salonEl) salonEl.textContent = gbp(product.salonPrice) + " UK salon equivalent";
    if (metaEl) metaEl.textContent = product.collection + " · " + product.colour + " Glueless Lace";

    function syncUrl() {
      const next = new URLSearchParams();
      next.set("id", product.id);
      next.set("size", selectedSize);
      next.set("finish", selectedFinish);
      history.replaceState(null, "", "product.html?" + next.toString());
    }

    function renderProduct() {
      const pence = unitPence(product, selectedSize, selectedFinish);
      const unavailable = product.unavailableSizes.includes(selectedSize);

      if (firstPriceEl) {
        firstPriceEl.textContent = gbp(pence);
        firstPriceEl.setAttribute("data-pence", String(pence));
      }
      if (priceEl) {
        priceEl.textContent = gbp(pence);
        priceEl.setAttribute("data-pence", String(pence));
      }

      if (imgEl) {
        imgEl.src = showingDetail ? product.detailImg : product.img;
        imgEl.alt = showingDetail ? product.detailAlt : product.alt;
      }
      if (detailBtn) {
        detailBtn.setAttribute("aria-pressed", showingDetail ? "true" : "false");
        detailBtn.textContent = showingDetail ? "Show full unit portrait" : "Inspect HD lace macro";
      }

      Object.keys(SIZES).forEach((sz) => {
        const b = document.querySelector("[data-shop='size-" + sz + "']");
        if (!b) return;
        const active = sz === selectedSize;
        const oos = product.unavailableSizes.includes(sz);
        b.setAttribute("aria-pressed", active ? "true" : "false");
        b.classList.toggle("is-active", active);
        b.classList.toggle("is-oos", oos);
      });

      Object.keys(FINISHES).forEach((fin) => {
        const b = document.querySelector("[data-shop='" + fin + "']");
        if (!b) return;
        const active = fin === selectedFinish;
        b.setAttribute("aria-pressed", active ? "true" : "false");
        b.classList.toggle("is-active", active);
      });

      if (unavailable) {
        if (addBtn) addBtn.disabled = true;
        if (availEl) {
          availEl.textContent = SIZES[selectedSize].label + " is currently out of stock for " + product.name + ". Select 18\" or 22\" for immediate UK dispatch.";
          availEl.classList.add("is-warning");
        }
      } else {
        if (addBtn) addBtn.disabled = false;
        if (availEl) {
          availEl.textContent = "In stock in our UK studio · Dispatches in 24 hours · 14-day uncut-lace returns.";
          availEl.classList.remove("is-warning");
        }
      }
      syncUrl();
    }

    if (detailBtn) {
      detailBtn.addEventListener("click", () => {
        showingDetail = !showingDetail;
        renderProduct();
      });
    }

    Object.keys(SIZES).forEach((sz) => {
      const b = document.querySelector("[data-shop='size-" + sz + "']");
      if (b) {
        b.addEventListener("click", () => {
          selectedSize = sz;
          renderProduct();
        });
      }
    });

    Object.keys(FINISHES).forEach((fin) => {
      const b = document.querySelector("[data-shop='" + fin + "']");
      if (b) {
        b.addEventListener("click", () => {
          selectedFinish = fin;
          renderProduct();
        });
      }
    });

    if (addBtn) {
      addBtn.addEventListener("click", () => {
        if (product.unavailableSizes.includes(selectedSize)) return;
        const state = loadState();
        const key = product.id + "-" + selectedSize + "-" + selectedFinish;
        const existing = state.cart.find((item) => item.key === key);
        if (existing) {
          existing.qty += 1;
        } else {
          state.cart.push({
            key,
            id: product.id,
            size: selectedSize,
            finish: selectedFinish,
            qty: 1,
            cap: capEl ? capEl.value : "Medium (M)",
            part: partEl ? partEl.value : "Middle Part",
            note: noteEl ? noteEl.value.trim() : ""
          });
        }
        saveState(state);
        location.href = "cart.html";
      });
    }

    renderProduct();
  }

  function initCart() {
    const root = document.getElementById("cart-stage");
    if (!root) return;

    const listEl = document.getElementById("cart-lines");
    const emptyEl = document.getElementById("cart-empty");
    const summaryEl = document.getElementById("cart-summary");
    const subtotalEl = document.getElementById("cart-subtotal");
    const discountRow = document.getElementById("cart-discount-row");
    const discountEl = document.getElementById("cart-discount");
    const totalEl = document.querySelector("[data-shop='total']");
    const codeInput = document.querySelector("[data-shop='code']");
    const applyBtn = document.querySelector("[data-shop='apply']");
    const msgEl = document.querySelector("[data-shop='message']");
    const undoBanner = document.getElementById("cart-undo");
    const undoBtn = document.getElementById("cart-undo-btn");
    const sampleBtn = document.getElementById("load-sample-bag-btn");

    function renderCart() {
      const state = loadState();
      const totals = computeTotals(state);
      const hasItems = state.cart.length > 0;

      if (emptyEl) emptyEl.hidden = hasItems;
      if (summaryEl) summaryEl.hidden = !hasItems;
      if (undoBanner) undoBanner.hidden = !state.lastRemoved;

      if (listEl) {
        listEl.innerHTML = state.cart.map((item) => {
          const p = byId(item.id);
          const each = unitPence(p, item.size, item.finish);
          const vLabel = variantText(item.size, item.finish);
          const reopenUrl = "product.html?id=" + encodeURIComponent(p.id) + "&size=" + encodeURIComponent(item.size) + "&finish=" + encodeURIComponent(item.finish);
          return `<article class="bag-line" data-shop="line">
            <img class="bag-line__img" src="${esc(p.img)}" alt="${esc(p.alt)}" width="160" height="213">
            <div class="bag-line__info">
              <div class="bag-line__head">
                <h2>${esc(p.name)}</h2>
                <strong class="bag-line__price">${gbp(each * item.qty)}</strong>
              </div>
              <p class="bag-line__variant">${esc(vLabel)} · ${esc(item.cap || "Medium (M)")} · ${esc(item.part || "Middle Part")} · ${gbp(each)} each</p>
              <div class="bag-line__controls">
                <div class="qty-box" aria-label="Quantity controls">
                  <button type="button" class="qty-btn" data-shop="decrease" data-key="${esc(item.key)}" aria-label="Decrease quantity">−</button>
                  <span class="qty-val" data-shop="quantity">${item.qty}</span>
                  <button type="button" class="qty-btn" data-shop="increase" data-key="${esc(item.key)}" aria-label="Increase quantity">+</button>
                </div>
                <a class="shop-link" data-shop="reopen" href="${reopenUrl}">Reopen configuration</a>
                <button type="button" class="shop-link shop-link--muted" data-remove-key="${esc(item.key)}">Remove</button>
              </div>
            </div>
          </article>`;
        }).join("");

        listEl.querySelectorAll("[data-shop='increase']").forEach((btn) => {
          btn.addEventListener("click", () => {
            const st = loadState();
            const target = st.cart.find((x) => x.key === btn.getAttribute("data-key"));
            if (target && target.qty < 10) {
              target.qty += 1;
              saveState(st);
              renderCart();
            }
          });
        });

        listEl.querySelectorAll("[data-shop='decrease']").forEach((btn) => {
          btn.addEventListener("click", () => {
            const st = loadState();
            const idx = st.cart.findIndex((x) => x.key === btn.getAttribute("data-key"));
            if (idx >= 0) {
              if (st.cart[idx].qty > 1) {
                st.cart[idx].qty -= 1;
              } else {
                st.lastRemoved = st.cart[idx];
                st.cart.splice(idx, 1);
                if (!st.cart.length) { st.code = ""; st.delivery = "standard"; }
              }
              saveState(st);
              renderCart();
            }
          });
        });

        listEl.querySelectorAll("[data-remove-key]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const st = loadState();
            const idx = st.cart.findIndex((x) => x.key === btn.getAttribute("data-remove-key"));
            if (idx >= 0) {
              st.lastRemoved = st.cart[idx];
              st.cart.splice(idx, 1);
              if (!st.cart.length) { st.code = ""; st.delivery = "standard"; }
              saveState(st);
              renderCart();
            }
          });
        });
      }

      if (subtotalEl) subtotalEl.textContent = gbp(totals.subtotal);
      if (discountRow) discountRow.hidden = totals.discount === 0;
      if (discountEl) discountEl.textContent = "−" + gbp(totals.discount);
      if (totalEl) {
        totalEl.textContent = gbp(totals.total);
        totalEl.setAttribute("data-pence", String(totals.total));
      }
      if (codeInput && state.code && !codeInput.value) {
        codeInput.value = state.code;
      }
    }

    if (applyBtn && codeInput) {
      applyBtn.addEventListener("click", () => {
        const st = loadState();
        const entered = codeInput.value.trim().toUpperCase();
        if (!st.cart.length) return;
        if (entered === "EFFORTLESS10") {
          st.code = "EFFORTLESS10";
          saveState(st);
          if (msgEl) {
            msgEl.textContent = "EFFORTLESS10 applied: 10% UK launch discount active.";
            msgEl.classList.remove("is-error");
          }
          renderCart();
        } else if (entered === "") {
          st.code = "";
          saveState(st);
          if (msgEl) {
            msgEl.textContent = "Launch code cleared.";
            msgEl.classList.remove("is-error");
          }
          renderCart();
        } else {
          if (msgEl) {
            msgEl.textContent = "Code not recognised. Try EFFORTLESS10 for 10% off launch pricing.";
            msgEl.classList.add("is-error");
          }
          renderCart();
        }
      });
    }

    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        const st = loadState();
        if (st.lastRemoved) {
          st.cart.push(st.lastRemoved);
          st.lastRemoved = null;
          saveState(st);
          renderCart();
        }
      });
    }

    if (sampleBtn) {
      sampleBtn.addEventListener("click", () => {
        const st = loadState();
        st.cart.push({
          key: "1-22-couture",
          id: "1",
          size: "22",
          finish: "couture",
          qty: 1,
          cap: "Medium (M)",
          part: "Middle Part",
          note: ""
        });
        saveState(st);
        renderCart();
      });
    }

    renderCart();
  }

  function initCheckout() {
    const form = document.getElementById("checkout-form");
    if (!form) return;

    const emptyEl = document.getElementById("checkout-empty");
    const gridEl = document.getElementById("checkout-grid");
    const linesEl = document.getElementById("checkout-lines");
    const subEl = document.getElementById("co-subtotal");
    const discRow = document.getElementById("co-discount-row");
    const discEl = document.getElementById("co-discount");
    const shipEl = document.getElementById("co-shipping");
    const totalEl = document.querySelector("[data-shop='total']");
    const stdRadio = document.querySelector("[data-shop='standard']");
    const expRadio = document.querySelector("[data-shop='express']");
    const declineRadio = document.querySelector("[data-shop='decline']");
    const approveRadio = document.querySelector("[data-shop='approve']");
    const msgEl = document.querySelector("[data-shop='message']");
    const payBtn = document.querySelector("[data-shop='pay']");
    const sampleBtn = document.getElementById("checkout-sample-btn");

    let submitting = false;

    function renderCheckout() {
      const st = loadState();
      const hasItems = st.cart.length > 0;
      if (emptyEl) emptyEl.hidden = hasItems;
      if (gridEl) gridEl.hidden = !hasItems;
      if (!hasItems) return;

      const totals = computeTotals(st);
      if (stdRadio) stdRadio.checked = st.delivery !== "express";
      if (expRadio) expRadio.checked = st.delivery === "express";

      if (linesEl) {
        linesEl.innerHTML = st.cart.map((item) => {
          const p = byId(item.id);
          const each = unitPence(p, item.size, item.finish);
          return `<div class="summary-line" data-shop="line">
            <img src="${esc(p.img)}" alt="${esc(p.alt)}" width="72" height="96">
            <div>
              <strong>${esc(p.name)} × ${item.qty}</strong>
              <p>${esc(variantText(item.size, item.finish))} · ${esc(item.cap || "Medium (M)")} · ${esc(item.part || "Middle Part")}</p>
            </div>
            <span>${gbp(each * item.qty)}</span>
          </div>`;
        }).join("");
      }

      if (subEl) subEl.textContent = gbp(totals.subtotal);
      if (discRow) discRow.hidden = totals.discount === 0;
      if (discEl) discEl.textContent = "−" + gbp(totals.discount);
      if (shipEl) shipEl.textContent = totals.shipping ? gbp(totals.shipping) : "Free";
      if (totalEl) {
        totalEl.textContent = gbp(totals.total);
        totalEl.setAttribute("data-pence", String(totals.total));
      }
      if (payBtn) {
        payBtn.textContent = "Pay " + gbp(totals.total) + " (Sandbox)";
      }
    }

    if (stdRadio) {
      stdRadio.addEventListener("change", () => {
        const st = loadState();
        st.delivery = "standard";
        saveState(st);
        renderCheckout();
      });
    }
    if (expRadio) {
      expRadio.addEventListener("change", () => {
        const st = loadState();
        st.delivery = "express";
        saveState(st);
        renderCheckout();
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (submitting) return;
      const st = loadState();
      if (!st.cart.length) return;
      const totals = computeTotals(st);

      const mode = declineRadio && declineRadio.checked ? "decline" : (approveRadio && approveRadio.checked ? "approve" : "approve");
      if (mode === "decline") {
        if (msgEl) {
          msgEl.textContent = "Test payment declined. Your bag and delivery selection are saved. Choose approved payment to retry.";
          msgEl.classList.add("is-error");
        }
        renderCheckout();
        return;
      }

      submitting = true;
      const orderNum = st.orders.length + 1;
      const orderId = "RH-" + String(orderNum).padStart(4, "0");
      const order = {
        id: orderId,
        createdAt: new Date().toISOString().slice(0, 10),
        items: st.cart.map((item) => {
          const p = byId(item.id);
          return {
            id: p.id,
            name: p.name,
            img: p.img,
            alt: p.alt,
            colour: p.colour,
            variant: variantText(item.size, item.finish),
            cap: item.cap || "Medium (M)",
            part: item.part || "Middle Part",
            qty: item.qty,
            unitPence: unitPence(p, item.size, item.finish)
          };
        }),
        subtotal: totals.subtotal,
        code: st.code,
        discount: totals.discount,
        delivery: st.delivery,
        deliveryLabel: (DELIVERY[st.delivery] || DELIVERY.standard).label,
        shipping: totals.shipping,
        total: totals.total,
        status: "Delivered",
        returned: false,
        reason: ""
      };
      st.orders.unshift(order);
      st.cart = [];
      st.code = "";
      st.delivery = "standard";
      st.lastRemoved = null;
      saveState(st);
      location.href = "confirmation.html?id=" + encodeURIComponent(orderId);
    });

    if (sampleBtn) {
      sampleBtn.addEventListener("click", () => {
        const st = loadState();
        st.cart.push({
          key: "1-22-couture",
          id: "1",
          size: "22",
          finish: "couture",
          qty: 1,
          cap: "Medium (M)",
          part: "Middle Part",
          note: ""
        });
        saveState(st);
        renderCheckout();
      });
    }

    renderCheckout();
  }

  function renderBreakdown(el, order) {
    if (!el) return;
    const discHtml = order.discount > 0
      ? `<div class="totals-row"><span>Launch code (${esc(order.code || "EFFORTLESS10")})</span><span>−${gbp(order.discount)}</span></div>`
      : "";
    el.innerHTML = `<div class="totals-row"><span>Subtotal</span><span>${gbp(order.subtotal)}</span></div>
      ${discHtml}
      <div class="totals-row"><span>UK delivery</span><span>${order.shipping ? gbp(order.shipping) : "Free"}</span></div>`;
  }

  function initConfirmation() {
    const root = document.getElementById("confirmation-stage");
    if (!root) return;
    const st = loadState();
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const order = st.orders.find((o) => o.id === id) || st.orders[0];
    const emptyEl = document.getElementById("confirm-empty");
    const cardEl = document.getElementById("confirm-card");
    const headingEl = document.getElementById("confirm-heading");
    if (!order) {
      if (emptyEl) emptyEl.hidden = false;
      if (cardEl) cardEl.hidden = true;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;
    if (cardEl) cardEl.hidden = false;
    if (headingEl) headingEl.textContent = "Your sandbox order is confirmed.";

    const idEl = document.querySelector("[data-shop='order-id']");
    const totalEl = document.querySelector("[data-shop='total']");
    const delivEl = document.getElementById("confirm-delivery");
    const linesEl = document.getElementById("confirm-lines");
    const breakEl = document.getElementById("confirm-breakdown");
    if (idEl) idEl.textContent = order.id;
    if (totalEl) {
      totalEl.textContent = gbp(order.total);
      totalEl.setAttribute("data-pence", String(order.total));
    }
    if (delivEl) delivEl.textContent = order.deliveryLabel;
    if (linesEl) {
      linesEl.innerHTML = order.items.map((it) =>
        `<div class="summary-line" data-shop="line">
          <img src="${esc(it.img)}" alt="${esc(it.alt)}" width="72" height="96">
          <div><strong>${esc(it.name)} × ${it.qty}</strong><p>${esc(it.variant)} · ${esc(it.cap || "Medium (M)")} · ${esc(it.part || "Middle Part")}</p></div>
          <span>${gbp(it.unitPence * it.qty)}</span>
        </div>`
      ).join("");
    }
    renderBreakdown(breakEl, order);
  }

  function initAccount() {
    const listEl = document.getElementById("orders-list");
    if (!listEl) return;
    const st = loadState();
    const emptyEl = document.getElementById("orders-empty");
    if (!st.orders.length) {
      if (emptyEl) emptyEl.hidden = false;
      listEl.innerHTML = "";
      return;
    }
    if (emptyEl) emptyEl.hidden = true;
    listEl.innerHTML = st.orders.map((o) => {
      const count = o.items.reduce((a, b) => a + b.qty, 0);
      return `<a class="order-row" data-shop="history" href="order.html?id=${encodeURIComponent(o.id)}">
        <div>
          <strong class="order-row__id">${esc(o.id)}</strong>
          <p class="order-row__meta">${count} unit${count === 1 ? "" : "s"} · ${esc(o.deliveryLabel)} · ${esc(o.status)}</p>
        </div>
        <div class="order-row__right">
          <strong class="order-row__total">${gbp(o.total)}</strong>
          <span>Track order →</span>
        </div>
      </a>`;
    }).join("");
  }

  function initOrder() {
    const root = document.getElementById("order-stage");
    if (!root) return;
    const st = loadState();
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const order = st.orders.find((o) => o.id === id) || st.orders[0];
    const emptyEl = document.getElementById("order-empty");
    const cardEl = document.getElementById("order-card");
    if (!order) {
      if (emptyEl) emptyEl.hidden = false;
      if (cardEl) cardEl.hidden = true;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;
    if (cardEl) cardEl.hidden = false;

    const idEl = document.querySelector("[data-shop='order-id']");
    const totalEl = document.querySelector("[data-shop='total']");
    const statusEl = document.getElementById("order-status");
    const linesEl = document.getElementById("order-lines");
    const returnWrap = document.getElementById("order-return-wrap");

    if (idEl) idEl.textContent = order.id;
    if (totalEl) {
      totalEl.textContent = gbp(order.total);
      totalEl.setAttribute("data-pence", String(order.total));
    }
    if (statusEl) statusEl.textContent = order.status;
    if (linesEl) {
      linesEl.innerHTML = order.items.map((it) =>
        `<div class="summary-line" data-shop="line">
          <img src="${esc(it.img)}" alt="${esc(it.alt)}" width="72" height="96">
          <div><strong>${esc(it.name)} × ${it.qty}</strong><p>${esc(it.variant)} · ${esc(it.cap || "Medium (M)")} · ${esc(it.part || "Middle Part")}</p></div>
          <span>${gbp(it.unitPence * it.qty)}</span>
        </div>`
      ).join("");
    }
    renderBreakdown(document.getElementById("order-breakdown"), order);
    if (returnWrap) {
      returnWrap.innerHTML = order.returned
        ? `<p class="status-badge">Return requested (${esc(order.reason || "submitted")})</p>`
        : `<a class="shop-btn shop-btn--ghost" data-shop="return" href="returns.html?id=${encodeURIComponent(order.id)}">Request a return</a>`;
    }
  }

  function initReturns() {
    const root = document.getElementById("returns-stage");
    if (!root) return;
    const st = loadState();
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const order = st.orders.find((o) => o.id === id) || st.orders[0];
    const emptyEl = document.getElementById("returns-empty");
    const cardEl = document.getElementById("returns-card");
    if (!order) {
      if (emptyEl) emptyEl.hidden = false;
      if (cardEl) cardEl.hidden = true;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;
    if (cardEl) cardEl.hidden = false;

    const idEl = document.querySelector("[data-shop='order-id']");
    const totalEl = document.querySelector("[data-shop='total']");
    const linesEl = document.getElementById("returns-lines");
    const formEl = document.getElementById("returns-form");
    const reasonEl = document.querySelector("[data-shop='reason']");
    const statusEl = document.querySelector("[data-shop='status']");

    function renderReturnState(ord) {
      if (idEl) idEl.textContent = ord.id;
      if (totalEl) {
        totalEl.textContent = gbp(ord.total);
        totalEl.setAttribute("data-pence", String(ord.total));
      }
      if (linesEl) {
        linesEl.innerHTML = ord.items.map((it) =>
          `<div class="summary-line" data-shop="line">
            <img src="${esc(it.img)}" alt="${esc(it.alt)}" width="72" height="96">
            <div><strong>${esc(it.name)} × ${it.qty}</strong><p>${esc(it.variant)} · ${esc(it.cap || "Medium (M)")} · ${esc(it.part || "Middle Part")}</p></div>
            <span>${gbp(it.unitPence * it.qty)}</span>
          </div>`
        ).join("");
      }
      renderBreakdown(document.getElementById("returns-breakdown"), ord);
      if (ord.returned) {
        if (formEl) formEl.hidden = true;
        if (statusEl) {
          statusEl.textContent = "Return requested · Prepaid UK label issued for uncut-lace inspection.";
          statusEl.classList.add("is-confirmed");
        }
      } else {
        if (formEl) formEl.hidden = false;
        if (statusEl) {
          statusEl.textContent = "Eligible for 14-day UK return (unworn unit, uncut HD lace).";
          statusEl.classList.remove("is-confirmed");
        }
      }
    }

    if (formEl) {
      formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        const cur = loadState();
        const target = cur.orders.find((o) => o.id === order.id);
        if (!target || target.returned) return;
        target.returned = true;
        target.status = "Return requested";
        target.reason = reasonEl ? reasonEl.value : "fit";
        saveState(cur);
        renderReturnState(target);
      });
    }

    renderReturnState(order);
  }

  function boot() {
    const state = loadState();
    syncBagBadges(state);
    initCollection();
    initProduct();
    initCart();
    initCheckout();
    initConfirmation();
    initAccount();
    initOrder();
    initReturns();
    document.body.setAttribute("data-ready", "true");
    document.body.setAttribute("data-sandbox", "true");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
