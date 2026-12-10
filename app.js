/**
 * ELORA COLLECTIONS - LUXURY SHOPPING ENGINE
 * The Art of Thoughtful Giving
 * Features:
 * - Full-Screen Product Detail View (Computer view: Image on LEFT, Words on RIGHT; Mobile view: Stacked)
 * - Color icons/swatches completely removed
 * - Curated Product Recommendations at the bottom of the full-screen view
 * - Normal, compact product card sizes on the Home Page
 * - Responsive Search System: hides other marketing sections & shows ONLY searched items
 * - Uganda WhatsApp Ordering (0706808631)
 * - All prices in UGX
 * - Cleaned-up Shopping Bag (greeting note & box dropdown removed)
 * - Animated Logo Preloader & Sticky Navigation
 */

const app = {
  // Uganda WhatsApp Phone Number (International wa.me format)
  whatsappNumber: '256706808631',
  displayPhoneNumber: '0706808631',

  // Currency Settings (Strictly UGX)
  currencySymbol: 'UGX ',

  // Active product being viewed in Full Screen
  activeModalProduct: null,
  activeCategory: 'all',
  activeSearchQuery: '',

  // Products Database (All in UGX with rich search keywords)
  products: [
    {
      id: 'hamper-royal',
      title: 'The Royal Empress Gift Hamper',
      subtitle: 'Complete Luxury Surprise Box for Her',
      category: 'hampers',
      priceUGX: 380000,
      originalPriceUGX: 450000,
      image: 'assets/hero-banner.jpg',
      badge: 'Bestseller Hamper',
      badgeType: 'gold',
      rating: 5.0,
      reviews: 48,
      watermark: 'EMPRESS',
      tags: 'ALL-IN-ONE • BAG + JEWELRY + SATIN RIBBON',
      description: 'The ultimate gesture of adoration. Contains our signature Structured Noir Bag with Silk Twilly, the 18K Gold-Plated Clover Jewelry Set, packaged in our keepsake box with double satin ribbon and a personalized greeting card.',
      keywords: 'hamper basket gift box royal empress surprise all in one bag handbag jewelry necklace earrings bracelet ring ribbons presentation luxury anniversary birthday for her women'
    },
    {
      id: 'bag-noir-scarf',
      title: 'Elora Noir Top-Handle Bag with Silk Twilly',
      subtitle: 'Structured Luxury Handbag with Gold Turnlock',
      category: 'bags',
      priceUGX: 180000,
      originalPriceUGX: 220000,
      image: 'assets/product-bag.jpg',
      badge: 'Top Gift For Her',
      badgeType: 'burgundy',
      rating: 4.9,
      reviews: 62,
      watermark: 'ELORA',
      tags: 'STRUCTURED • SILK TWILLY • GOLD LOCK',
      description: 'Sophisticated structured handbag in textured vegan leather, featuring luxurious gold turnlock hardware and an elegant designer silk twilly scarf wrapped handle. Includes detachable gold chain crossbody strap.',
      keywords: 'bag handbag purse tote satchel noir black gold turnlock silk twilly scarf handle leather crossbody luxury women accessories'
    },
    {
      id: 'jewelry-clover-suite',
      title: 'Royal 5-Piece Alhambra Clover Jewelry Suite',
      subtitle: '18K Gold Plating with Black Onyx Inlays',
      category: 'jewelry',
      priceUGX: 195000,
      originalPriceUGX: 250000,
      image: 'assets/product-jewelry.jpg',
      badge: '18K Gold Plated',
      badgeType: 'gold',
      rating: 5.0,
      reviews: 94,
      watermark: 'ROYAL',
      tags: '18K GOLD • BLACK ONYX • 5-PIECE MATCHING SET',
      description: 'Inspired by timeless royal heritage. Complete 5-piece jewelry suite comprising the statement clover necklace, matching drop ring, cuff bangle, delicate link bracelet, and clover stud earrings.',
      keywords: 'jewelry jewellery 18k gold alhambra clover onyx black necklace earrings studs ring drop ring bangle cuff bracelet chain 5 piece suite gift women luxury'
    },
    {
      id: 'bottle-duo-hydration',
      title: 'Aesthetic Motivational Time-Marker Water Bottles',
      subtitle: 'Dual Set (Clear & Smoky Charcoal)',
      category: 'lifestyle',
      priceUGX: 85000,
      originalPriceUGX: 110000,
      image: 'assets/product-bottle.jpg',
      badge: 'Self-Care Essential',
      badgeType: 'pink',
      rating: 4.8,
      reviews: 37,
      watermark: 'HYDRA',
      tags: 'BOROSILICATE GLASS • DUAL PACK • TIME MARKERS',
      description: 'Stay radiantly hydrated all day. Duo pack of minimalist glass water bottles with hourly time markers and refill guidelines. Perfect for fruit-infused detox water, gym, office, and nightstand.',
      keywords: 'bottle water bottles cup tumbler flask hydration gym office detox lifestyle self care glass dual pack time markers'
    },
    {
      id: 'hamper-selfcare-deluxe',
      title: 'Blush & Radiance Self-Care Pamper Box',
      subtitle: 'Jewelry + Duo Bottles + Keepsake Trunk',
      category: 'hampers',
      priceUGX: 290000,
      originalPriceUGX: 340000,
      image: 'assets/product-bottle.jpg',
      badge: 'Pamper Gift',
      badgeType: 'pink',
      rating: 4.9,
      reviews: 41,
      watermark: 'PAMPER',
      tags: 'DUO BOTTLES + CLOVER JEWELRY + BLUSH BOX',
      description: 'A pampering self-care hamper for birthdays and milestone celebrations. Features our aesthetic duo hydration bottles, matching 18K clover jewelry pieces, and delicate blush satin gift presentation.',
      keywords: 'hamper basket pamper self care gift box blush pink bottles water hydration clover jewelry necklace birthday surprise women'
    },
    {
      id: 'bag-classic-noir',
      title: 'Elora Noir Evening Crossbody Bag',
      subtitle: 'Detachable Gold Chain & Scarf Wrapped',
      category: 'bags',
      priceUGX: 160000,
      originalPriceUGX: 190000,
      image: 'assets/product-bag.jpg',
      badge: 'Classic Style',
      badgeType: 'burgundy',
      rating: 4.9,
      reviews: 32,
      watermark: 'NOIR',
      tags: 'CROSSBODY • GENUINE HARDWARE • COMPACT',
      description: 'Perfect for day-to-night glamour. Features a structured silhouette, twist lock clasp, fine edge painting, and a printed nautical silk scarf accent.',
      keywords: 'bag handbag crossbody evening bag clutch purse noir black gold chain scarf mini bag accessories women'
    },
    {
      id: 'hamper-velvet-rose',
      title: 'Blush Rose Keepsake Hamper',
      subtitle: 'Romantic Surprise Gift Box with Silk Scarf & Jewelry',
      category: 'hampers',
      priceUGX: 320000,
      originalPriceUGX: 370000,
      image: 'assets/hero-banner.jpg',
      badge: 'Romantic Choice',
      badgeType: 'pink',
      rating: 5.0,
      reviews: 29,
      watermark: 'ROMANCE',
      tags: 'ROMANTIC • CLOVER SET + SILK SCARF + KEEPSAKE BOX',
      description: 'Specially curated to express deep appreciation and love. Packed with radiant 18K clover pieces, satin twilly, and custom keepsake presentation.',
      keywords: 'hamper basket gift box romantic love anniversary birthday rose pink jewelry clover scarf surprise gift for her'
    },
    {
      id: 'jewelry-clover-necklace-earrings',
      title: 'Alhambra Clover Pendant Necklace & Studs Duo',
      subtitle: '18K Yellow Gold Plating with Onyx Black Inlays',
      category: 'jewelry',
      priceUGX: 120000,
      originalPriceUGX: 150000,
      image: 'assets/product-jewelry.jpg',
      badge: 'Everyday Luxury',
      badgeType: 'gold',
      rating: 4.9,
      reviews: 53,
      watermark: 'CLOVER',
      tags: '18K GOLD • PENDANT & EARRINGS • MINIMAL LUXURY',
      description: 'The essential duo for understated daily elegance. Features the iconic four-leaf clover motif in onyx black encased in gleaming 18K gold.',
      keywords: 'jewelry jewellery clover necklace pendant earrings studs gold 18k onyx black duo gift women'
    }
  ],

  // Cart State (Persisted in LocalStorage)
  cart: JSON.parse(localStorage.getItem('elora_cart') || '[]'),

  // Load products from localStorage (saved by owner in admin.html)
  loadProductsFromStorage() {
    try {
      const stored = localStorage.getItem('elora_admin_products');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.products = parsed;
          return;
        }
      }
    } catch (e) {
      console.warn('Error reading admin products:', e);
    }
  },

  // Initialization
  init() {
    this.loadProductsFromStorage();
    this.setupSplashScreen();
    this.setupStickyNav();
    this.setupHeroCarousel();
    this.renderProducts();
    this.setupFilters();
    this.setupSearch();
    this.setupFullScreenProductView();
    this.setupCart();
    this.setupMobileMenu();
    this.setupStorageSync();
    this.setupFirebaseSync();
    console.log('Elora Collections Luxury Engine Initialized.');
  },

  setupFirebaseSync() {
    if (!window.eloraFirebase || !window.eloraFirebase.isConfigured()) return;

    let seededOnce = false;
    window.eloraFirebase.subscribeProducts((cloudProducts, isEmpty) => {
      if (isEmpty && !seededOnce) {
        seededOnce = true;
        window.eloraFirebase.seedDefaultProducts(this.products).catch((err) => {
          console.warn('Could not seed default products to Firebase:', err);
        });
        return;
      }

      if (Array.isArray(cloudProducts) && cloudProducts.length > 0) {
        this.products = cloudProducts;
        try {
          localStorage.setItem('elora_admin_products', JSON.stringify(cloudProducts));
        } catch (e) {
          // Ignore localStorage quota errors when caching large catalogs
        }

        if (this.activeSearchQuery) {
          this.performSearch(this.activeSearchQuery);
        } else {
          this.renderProducts(this.activeCategory || 'all');
        }
      }
    });
  },

  setupStorageSync() {
    window.addEventListener('storage', (e) => {
      if (e.key === 'elora_admin_products') {
        this.loadProductsFromStorage();
        this.renderProducts();
      }
    });
  },

  /* ------------------------------------------------------------------------
     1. ANIMATED LOGO SPLASH SCREEN
     ------------------------------------------------------------------------ */
  setupSplashScreen() {
    const splash = document.getElementById('splashScreen');
    const skipBtn = document.getElementById('skipSplashBtn');

    const hideSplash = () => {
      document.body.classList.remove('splash-active');
      splash.classList.add('hidden');
      setTimeout(() => {
        splash.style.display = 'none';
      }, 800);
    };

    if (skipBtn) {
      skipBtn.addEventListener('click', hideSplash);
    }

    // Auto-transition to main site after 2.8 seconds of luxury animation
    setTimeout(hideSplash, 2800);
  },

  showReplaySplash() {
    const splash = document.getElementById('splashScreen');
    if (!splash) return;
    document.body.classList.add('splash-active');
    splash.style.display = 'flex';
    splash.classList.remove('hidden');
    setTimeout(() => {
      document.body.classList.remove('splash-active');
      splash.classList.add('hidden');
      setTimeout(() => {
        splash.style.display = 'none';
      }, 800);
    }, 2800);
  },

  /* ------------------------------------------------------------------------
     2. REFINED STICKY NAVIGATION
     ------------------------------------------------------------------------ */
  setupStickyNav() {
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  },

  /* ------------------------------------------------------------------------
     3. MOVING IMAGES HERO CAROUSEL
     ------------------------------------------------------------------------ */
  setupHeroCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    if (!slides.length) return;

    let current = 0;
    const total = slides.length;
    let timer = null;

    const goToSlide = (idx) => {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      current = (idx + total) % total;
      slides[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
    };

    const nextSlide = () => goToSlide(current + 1);

    const startTimer = () => {
      stopTimer();
      timer = setInterval(nextSlide, 5000);
    };

    const stopTimer = () => {
      if (timer) clearInterval(timer);
    };

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        goToSlide(idx);
        startTimer();
      });
    });

    const carousel = document.getElementById('heroCarousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', stopTimer);
      carousel.addEventListener('mouseleave', startTimer);
      carousel.addEventListener('touchstart', stopTimer, { passive: true });
      carousel.addEventListener('touchend', startTimer, { passive: true });
    }

    startTimer();
  },

  /* ------------------------------------------------------------------------
     4. CURRENCY FORMATTER (Strictly UGX)
     ------------------------------------------------------------------------ */
  formatPrice(priceUGX) {
    return this.currencySymbol + Number(priceUGX).toLocaleString('en-US');
  },

  /* ------------------------------------------------------------------------
     5. RENDER COMPACT PRODUCT CARDS
     ------------------------------------------------------------------------ */
  renderProducts(filter = 'all', searchQuery = '') {
    this.activeCategory = filter || 'all';
    if (searchQuery && searchQuery.trim().length > 0) {
      this.performSearch(searchQuery);
      return;
    }
    this.activeSearchQuery = '';

    // Normal non-searching mode: remove search state and show category filtered list
    document.body.classList.remove('is-searching');
    const searchBanner = document.getElementById('searchResultsBanner');
    if (searchBanner) searchBanner.style.display = 'none';

    let list = this.products;
    if (filter !== 'all') {
      list = list.filter(p => p.category === filter);
    }

    this.renderProductsList(list, false, '');
  },

  renderProductsList(list, isSearchResult = false, query = '') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="search-empty-state" style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2.8rem; color: var(--gold); margin-bottom: 16px;"></i>
          <h3 style="font-family: var(--font-serif); font-size: 1.5rem; color: var(--charcoal); margin-bottom: 8px;">
            ${isSearchResult ? `No products found for "${query}"` : 'No products found in this category'}
          </h3>
          <p style="color: var(--charcoal-muted); margin-bottom: 24px;">
            Try searching for a product name like <strong>"hamper"</strong>, <strong>"bag"</strong>, <strong>"jewelry"</strong>, or <strong>"bottle"</strong>.
          </p>
          <button class="btn btn-primary" onclick="app.exitSearch()">
            <i class="fa-solid fa-rotate-left"></i> View All Products
          </button>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(item => {
      const priceText = this.formatPrice(item.priceUGX);

      return `
        <div class="product-card" data-id="${item.id}" onclick="app.openPhoneModal('${item.id}')">
          <!-- Compact Image Container (Square / Elegant Proportion) -->
          <div class="product-image-container" title="Click to view details in full screen">
            <img src="${item.image}" alt="${item.title}" class="product-card-img" loading="lazy">
            
            <div class="product-badge-overlay">
              <span class="product-badge ${item.badgeType}">${item.badge}</span>
            </div>

            <div class="product-actions-overlay" onclick="event.stopPropagation()">
              <button class="action-circle-btn" onclick="app.openPhoneModal('${item.id}')" title="View Full Screen Details" aria-label="View Details">
                <i class="fa-solid fa-expand"></i>
              </button>
              <button class="action-circle-btn" onclick="app.addToCart('${item.id}')" title="Add to Gift Hamper Bag" aria-label="Add to Bag">
                <i class="fa-solid fa-bag-shopping"></i>
              </button>
            </div>
          </div>

          <!-- Product Details -->
          <div class="product-content">
            <div class="product-category-row">
              <span class="product-category-tag">${item.category.toUpperCase()}</span>
              <div class="product-rating">
                <i class="fa-solid fa-star"></i>
                <span>${item.rating}</span>
              </div>
            </div>

            <h3 class="product-title">${item.title}</h3>
            <p class="product-excerpt">${item.subtitle}</p>

            <div class="product-footer-row" onclick="event.stopPropagation()">
              <div class="product-price-box">
                <span class="price-current">${priceText}</span>
              </div>

              <div class="product-btn-group">
                <button class="product-whatsapp-btn" onclick="app.orderWhatsAppSingle('${item.id}')" title="Order on WhatsApp: 0706808631">
                  <i class="fa-brands fa-whatsapp"></i> Order on WhatsApp
                </button>
                <button class="add-bag-icon-btn" onclick="app.addToCart('${item.id}')" title="Add to Bag" aria-label="Add to Bag">
                  <i class="fa-solid fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  /* ------------------------------------------------------------------------
     6. FILTERS & SEARCH SYSTEM
     - Flexible matching by name, subtitle, category, tags, and keywords
     - When searching: hides other page sections and shows ONLY search results!
     - Provides clear return button to restore full view
     ------------------------------------------------------------------------ */
  setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-category');
        this.renderProducts(cat);
      });
    });
  },

  filterCategory(category) {
    const btn = document.querySelector(`.filter-btn[data-category="${category}"]`);
    if (btn) {
      btn.click();
    } else {
      this.renderProducts(category);
    }

    // Sync mobile bottom navigation active state
    const mobItems = document.querySelectorAll('.mob-nav-item');
    mobItems.forEach(el => {
      if (el.getAttribute('data-tab') === category) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    const section = document.getElementById('featured-products');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  },

  resetFilter() {
    const allBtn = document.querySelector('.filter-btn[data-category="all"]');
    if (allBtn) allBtn.click();
    this.exitSearch();
  },

  setupSearch() {
    const toggleBtn = document.getElementById('searchToggleBtn');
    const overlay = document.getElementById('searchOverlay');
    const input = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClearBtn');

    if (toggleBtn && overlay) {
      toggleBtn.addEventListener('click', () => {
        overlay.classList.toggle('active');
        if (overlay.classList.contains('active') && input) {
          input.focus();
        }
      });
    }

    if (input) {
      // Live search as user types
      input.addEventListener('input', (e) => {
        const query = e.target.value;
        if (query.trim().length > 0) {
          this.performSearch(query);
        } else {
          this.exitSearch();
        }
      });

      // Search on enter key
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.performSearch(e.target.value);
        } else if (e.key === 'Escape') {
          this.exitSearch();
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.exitSearch();
      });
    }
  },

  performSearch(query) {
    const rawQuery = query.trim();
    if (!rawQuery) {
      this.exitSearch();
      return;
    }
    this.activeSearchQuery = rawQuery;

    const q = rawQuery.toLowerCase();
    const searchTokens = q.split(/\s+/).filter(Boolean);

    // Filter matching products
    const matches = this.products.filter(product => {
      const searchTarget = [
        product.title,
        product.subtitle,
        product.description,
        product.category,
        product.tags,
        product.keywords || ''
      ].join(' ').toLowerCase();

      // Ensure every token matches somewhere in the product info
      return searchTokens.every(token => searchTarget.includes(token));
    });

    // Enter search isolation mode: hides hero, ticker, why-us, testimonials, etc.
    document.body.classList.add('is-searching');

    const searchBanner = document.getElementById('searchResultsBanner');
    const queryText = document.getElementById('searchQueryText');
    const countText = document.getElementById('searchCountText');

    if (searchBanner) searchBanner.style.display = 'block';
    if (queryText) queryText.textContent = rawQuery;
    if (countText) {
      countText.textContent = `Found ${matches.length} matching product${matches.length === 1 ? '' : 's'}`;
    }

    // Render matches
    this.renderProductsList(matches, true, rawQuery);

    // Smoothly scroll to the results catalog
    const section = document.getElementById('featured-products');
    if (section && window.scrollY > 300) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  },

  exitSearch() {
    this.activeSearchQuery = '';
    // Remove search isolation mode
    document.body.classList.remove('is-searching');

    const searchBanner = document.getElementById('searchResultsBanner');
    if (searchBanner) searchBanner.style.display = 'none';

    const input = document.getElementById('searchInput');
    if (input) input.value = '';

    const overlay = document.getElementById('searchOverlay');
    if (overlay) overlay.classList.remove('active');

    // Reset filter active button to 'all'
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(b => {
      if (b.getAttribute('data-category') === 'all') {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    // Reset mobile bottom nav active state to 'home'
    const mobItems = document.querySelectorAll('.mob-nav-item');
    mobItems.forEach(el => {
      if (el.getAttribute('data-tab') === 'home') {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    // Render all items
    this.renderProductsList(this.products, false, '');
  },

  /* ------------------------------------------------------------------------
     7. FULL-SCREEN PRODUCT DETAIL VIEW
     - Computer View: Image on LEFT, Words on RIGHT
     - Phone View: Stacked (Matching Image 2)
     - Color swatch icons completely REMOVED!
     - Recommendations at the bottom!
     ------------------------------------------------------------------------ */
  setupFullScreenProductView() {
    const backBtn = document.getElementById('fsBackBtn');
    if (backBtn) {
      backBtn.onclick = () => this.closePhoneModal();
    }

    // Action buttons inside full-screen view
    const waBtn = document.getElementById('fsWhatsAppBtn');
    if (waBtn) {
      waBtn.onclick = () => {
        if (!this.activeModalProduct) return;
        this.orderWhatsAppSingle(this.activeModalProduct.id);
      };
    }

    const addBtn = document.getElementById('fsAddBagBtn');
    if (addBtn) {
      addBtn.onclick = () => {
        if (!this.activeModalProduct) return;
        this.addToCart(this.activeModalProduct.id);
        this.updateCartUI();
      };
    }

    // Escape key listener for lightbox and modal
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const lb = document.getElementById('imageLightboxModal');
        if (lb && lb.classList.contains('active')) {
          this.closeImageLightbox();
          return;
        }
        this.closePhoneModal();
      }
    });
  },

  openPhoneModal(productId) {
    const item = this.products.find(p => p.id === productId);
    if (!item) return;

    this.activeModalProduct = item;

    const page = document.getElementById('productDetailPage');
    const tags = document.getElementById('fsTags');
    const watermark = document.getElementById('fsWatermark');
    const img = document.getElementById('fsImg');
    const price = document.getElementById('fsPrice');
    const title = document.getElementById('fsTitle');
    const desc = document.getElementById('fsDesc');
    const bagCount = document.getElementById('fsBagCount');

    // Populate main showcase
    if (tags) tags.textContent = item.tags;
    if (watermark) watermark.textContent = item.watermark;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.description;
    if (price) price.textContent = this.formatPrice(item.priceUGX);

    // Update bag badge
    const totalCount = this.cart.reduce((sum, i) => sum + i.qty, 0);
    if (bagCount) bagCount.textContent = totalCount;

    // Load Image
    if (img) {
      img.src = item.image;
      img.alt = item.title;
    }

    // Render Recommendations at the bottom of the full-screen view
    this.renderRecommendations(item.id);

    // Show full-screen page and scroll to top
    if (page) {
      page.classList.add('open');
      page.scrollTop = 0;
      document.body.classList.add('modal-open');
    }
  },

  renderRecommendations(currentId) {
    const recGrid = document.getElementById('fsRecommendationsGrid');
    if (!recGrid) return;

    // Filter out current product, show up to 4 recommendations
    const recs = this.products.filter(p => p.id !== currentId).slice(0, 4);

    recGrid.innerHTML = recs.map(rec => `
      <div class="fs-rec-card" onclick="app.openPhoneModal('${rec.id}')">
        <div class="fs-rec-img-box">
          <img src="${rec.image}" alt="${rec.title}" class="fs-rec-img" loading="lazy">
        </div>
        <div class="fs-rec-info">
          <span class="fs-rec-cat">${rec.category.toUpperCase()}</span>
          <h4 class="fs-rec-item-title">${rec.title}</h4>
          <div class="fs-rec-price-row">
            <span class="fs-rec-price">${this.formatPrice(rec.priceUGX)}</span>
            <button class="fs-rec-view-btn" onclick="event.stopPropagation(); app.openPhoneModal('${rec.id}')">
              View &rarr;
            </button>
          </div>
        </div>
      </div>
    `).join('');
  },

  closePhoneModal() {
    this.closeImageLightbox();
    const page = document.getElementById('productDetailPage');
    if (page) page.classList.remove('open');
    document.body.classList.remove('modal-open');
  },

  /* ------------------------------------------------------------------------
     7b. FULLSCREEN IMAGE LIGHTBOX / ZOOM VIEWER
     (Opens high-resolution image in full screen when clicked in details)
     ------------------------------------------------------------------------ */
  openImageLightbox() {
    if (!this.activeModalProduct) return;
    const modal = document.getElementById('imageLightboxModal');
    const img = document.getElementById('lightboxImg');

    if (img) {
      img.src = this.activeModalProduct.image;
      img.alt = this.activeModalProduct.title;
    }
    if (modal) {
      modal.classList.add('active');
    }
  },

  closeImageLightbox() {
    const modal = document.getElementById('imageLightboxModal');
    if (modal) {
      modal.classList.remove('active');
    }
  },

  openCartFromModal() {
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    if (cartOverlay && cartDrawer) {
      cartOverlay.classList.add('open');
      cartDrawer.classList.add('open');
    }
  },

  /* ------------------------------------------------------------------------
     8. WHATSAPP ORDERING SYSTEM (0706808631)
     ------------------------------------------------------------------------ */
  generateWhatsAppUrl(message) {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${this.whatsappNumber}?text=${encoded}`;
  },

  quickOrderWhatsApp(productTitle, priceUGX = null) {
    let priceFormatted = '';
    if (priceUGX) {
      priceFormatted = ` (${this.formatPrice(priceUGX)})`;
    }
    const message = `Hello Elora Collections! ✨\n\nI would like to order:\n📦 Product: *${productTitle}*${priceFormatted}\n\nCould you please confirm availability and delivery timeframe? Thank you!`;
    window.open(this.generateWhatsAppUrl(message), '_blank');
  },

  orderWhatsAppSingle(productId) {
    const item = this.products.find(p => p.id === productId);
    if (!item) return;

    const formattedPrice = Number(item.priceUGX || 0).toLocaleString('en-US');
    const message = `Hello Elora Collections, I would like to order ${item.title} for UGX ${formattedPrice}.`;
    window.open(this.generateWhatsAppUrl(message), '_blank');
  },

  /* ------------------------------------------------------------------------
     9. SHOPPING BAG DRAWER
     (Unwanted greeting card note & presentation box REMOVED)
     ------------------------------------------------------------------------ */
  setupCart() {
    const cartToggle = document.getElementById('cartToggleBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartClose = document.getElementById('cartCloseBtn');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');

    const openDrawer = () => {
      cartOverlay.classList.add('open');
      cartDrawer.classList.add('open');
    };

    const closeDrawer = () => {
      cartOverlay.classList.remove('open');
      cartDrawer.classList.remove('open');
    };

    if (cartToggle) cartToggle.onclick = openDrawer;
    if (cartOverlay) cartOverlay.onclick = closeDrawer;
    if (cartClose) cartClose.onclick = closeDrawer;

    if (checkoutBtn) {
      checkoutBtn.onclick = () => this.checkoutViaWhatsApp();
    }

    this.updateCartUI();
  },

  addToCart(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    const existing = this.cart.find(i => i.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      this.cart.push({
        id: product.id,
        title: product.title,
        priceUGX: product.priceUGX,
        image: product.image,
        qty: 1
      });
    }

    this.saveCart();
    this.updateCartUI();

    // Visual bounce feedback
    const badge = document.getElementById('cartCountBadge');
    if (badge) {
      badge.style.transform = 'scale(1.4)';
      setTimeout(() => badge.style.transform = 'scale(1)', 300);
    }

    // Do NOT open drawer; show luxury toast notification instead
    this.showAddedToast(product.title);
  },

  openCart() {
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    if (cartOverlay && cartDrawer) {
      cartOverlay.classList.add('open');
      cartDrawer.classList.add('open');
    }
  },

  showAddedToast(itemTitle) {
    const toast = document.getElementById('luxuryToast');
    const nameEl = document.getElementById('toastItemName');
    if (!toast) return;

    if (nameEl) nameEl.textContent = itemTitle;
    toast.classList.add('show');

    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  },

  updateQty(productId, delta) {
    const item = this.cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      this.cart = this.cart.filter(i => i.id !== productId);
    }

    this.saveCart();
    this.updateCartUI();
  },

  removeFromCart(productId) {
    this.cart = this.cart.filter(i => i.id !== productId);
    this.saveCart();
    this.updateCartUI();
  },

  saveCart() {
    localStorage.setItem('elora_cart', JSON.stringify(this.cart));
  },

  updateCartUI() {
    const list = document.getElementById('cartItemsList');
    const badge = document.getElementById('cartCountBadge');
    const fsBagCount = document.getElementById('fsBagCount');
    const totalDisplay = document.getElementById('cartTotalDisplay');

    const totalCount = this.cart.reduce((sum, item) => sum + item.qty, 0);
    if (badge) badge.textContent = totalCount;
    if (fsBagCount) fsBagCount.textContent = totalCount;

    if (!list) return;

    if (this.cart.length === 0) {
      list.innerHTML = `
        <div class="cart-empty-box">
          <i class="fa-solid fa-gift"></i>
          <p>Your Shopping Bag is currently empty.</p>
          <a href="#featured-products" class="btn btn-primary" onclick="document.getElementById('cartCloseBtn').click(); app.exitSearch();">
            <i class="fa-solid fa-bag-shopping"></i> Start Curating Gifts
          </a>
        </div>
      `;
      if (totalDisplay) totalDisplay.textContent = this.formatPrice(0);
      return;
    }

    let subtotalUGX = 0;
    list.innerHTML = this.cart.map(item => {
      const itemSubtotal = item.priceUGX * item.qty;
      subtotalUGX += itemSubtotal;
      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${item.title}</h4>
            <div class="cart-item-price">${this.formatPrice(item.priceUGX)} &times; ${item.qty} = ${this.formatPrice(itemSubtotal)}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="app.updateQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="app.updateQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="app.removeFromCart('${item.id}')" title="Remove item" aria-label="Remove item">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `;
    }).join('');

    // Directly show items subtotal without unwanted packaging fee
    if (totalDisplay) totalDisplay.textContent = this.formatPrice(subtotalUGX);
  },

  checkoutViaWhatsApp() {
    if (this.cart.length === 0) {
      alert('Your shopping bag is empty! Please add items before checking out.');
      return;
    }

    let message = `*NEW ORDER - ELORA COLLECTIONS* 🎁✨\n`;
    message += `------------------------------------\n`;
    message += `*Items in Shopping Bag:*\n`;

    let totalUGX = 0;
    this.cart.forEach((item, index) => {
      const itemTotal = item.priceUGX * item.qty;
      totalUGX += itemTotal;
      message += `${index + 1}. *${item.title}*\n   Qty: ${item.qty} | Subtotal: ${this.formatPrice(itemTotal)}\n`;
    });

    message += `------------------------------------\n`;
    message += `💰 *Total Estimated:* *${this.formatPrice(totalUGX)}*\n`;
    message += `------------------------------------\n`;
    message += `Hello! I would like to place this order with Elora Collections. Please confirm availability and delivery timeframe! Thank you.`;

    window.open(this.generateWhatsAppUrl(message), '_blank');
  },

  /* ------------------------------------------------------------------------
     10. MOBILE BOTTOM NAVIGATION
     (Handles smooth switching of words and icons at the bottom in phone view)
     ------------------------------------------------------------------------ */
  mobileNavSelect(tab, element) {
    const items = document.querySelectorAll('.mob-nav-item');
    items.forEach(el => el.classList.remove('active'));
    if (element) {
      element.classList.add('active');
    } else {
      const target = document.querySelector(`.mob-nav-item[data-tab="${tab}"]`);
      if (target) target.classList.add('active');
    }

    // Close any open full-screen product modal or cart drawer
    this.closePhoneModal();
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    if (cartCloseBtn) cartCloseBtn.click();

    if (tab === 'home') {
      this.exitSearch();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      this.exitSearch();
      this.filterCategory(tab);
      const section = document.getElementById('featured-products');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  },

  setupMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const menu = document.getElementById('navMenu');

    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        menu.classList.toggle('open');
      });

      menu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          menu.classList.remove('open');
        });
      });
    }
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
