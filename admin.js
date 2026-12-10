/**
 * ELORA COLLECTIONS — ADMIN DASHBOARD ENGINE
 * Handles authentication, CRUD operations, and localStorage sync.
 */

(function () {
  'use strict';

  /* ========================================================================
     CONSTANTS
     ======================================================================== */
  const ADMIN_PASSWORD = 'Elora2026';
  const AUTH_KEY = 'elora_admin_auth';
  const PRODUCTS_KEY = 'elora_admin_products';

  /* Default seed products — exact copy from the main store (app.js) */
  const DEFAULT_PRODUCTS = [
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
      tags: 'ALL-IN-ONE \u2022 BAG + JEWELRY + SATIN RIBBON',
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
      tags: 'STRUCTURED \u2022 SILK TWILLY \u2022 GOLD LOCK',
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
      tags: '18K GOLD \u2022 BLACK ONYX \u2022 5-PIECE MATCHING SET',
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
      tags: 'BOROSILICATE GLASS \u2022 DUAL PACK \u2022 TIME MARKERS',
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
      tags: 'CROSSBODY \u2022 GENUINE HARDWARE \u2022 COMPACT',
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
      tags: 'ROMANTIC \u2022 CLOVER SET + SILK SCARF + KEEPSAKE BOX',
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
      tags: '18K GOLD \u2022 PENDANT & EARRINGS \u2022 MINIMAL LUXURY',
      description: 'The essential duo for understated daily elegance. Features the iconic four-leaf clover motif in onyx black encased in gleaming 18K gold.',
      keywords: 'jewelry jewellery clover necklace pendant earrings studs gold 18k onyx black duo gift women'
    }
  ];

  /* ========================================================================
     STATE
     ======================================================================== */
  let products = [];
  let editingProductId = null;
  let deletingProductId = null;

  /* ========================================================================
     INITIALIZATION
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    bindLoginEvents();
    bindDashboardEvents();

    if (window.eloraFirebase && window.eloraFirebase.isConfigured()) {
      window.eloraFirebase.onAuthStateChanged(function (user) {
        if (user) {
          var userBadge = document.getElementById('topbarUserEmail');
          if (userBadge) {
            userBadge.innerHTML = '<i class="fa-solid fa-user-shield"></i> ' + escapeHTML(user.email || 'Admin');
          }
          showDashboard();
        } else {
          if (firebaseUnsubscribe) {
            firebaseUnsubscribe();
            firebaseUnsubscribe = null;
          }
          showLogin();
        }
      });
    } else {
      // Local fallback if Firebase is not configured
      if (sessionStorage.getItem(AUTH_KEY) === 'true') {
        showDashboard();
      } else {
        showLogin();
      }
    }
  });

  /* ========================================================================
     AUTHENTICATION
     ======================================================================== */
  function showLogin() {
    document.getElementById('loginGate').style.display = 'flex';
    document.getElementById('adminDashboard').style.display = 'none';
  }

  var firebaseUnsubscribe = null;
  var seededFirebaseOnce = false;

  function showDashboard() {
    document.getElementById('loginGate').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';
    loadProducts();
    renderStats();
    renderProductsTable();
    startFirebaseSync();
  }

  function startFirebaseSync() {
    if (!window.eloraFirebase || !window.eloraFirebase.isConfigured()) {
      showToast('Local mode: Add your Firebase config in firebase-config.js for live cloud sync.');
      return;
    }
    if (firebaseUnsubscribe) return;

    firebaseUnsubscribe = window.eloraFirebase.subscribeProducts(
      function (cloudProducts, isEmpty) {
        if (isEmpty && !seededFirebaseOnce) {
          seededFirebaseOnce = true;
          window.eloraFirebase.seedDefaultProducts(products).then(function () {
            showToast('Cloud catalog initialized with boutique items!');
          }).catch(function (err) {
            showToast('Firebase error: ' + err.message);
          });
          return;
        }

        products = cloudProducts;
        saveProducts();
        renderStats();
        var searchInput = document.getElementById('productSearchInput');
        renderProductsTable(searchInput ? searchInput.value : '');
      },
      function (err) {
        showToast('Firebase sync error: ' + (err && err.message ? err.message : 'Check Firestore rules'));
      }
    );
  }

  function logout() {
    sessionStorage.removeItem(AUTH_KEY);
    if (window.eloraFirebase && window.eloraFirebase.isConfigured()) {
      window.eloraFirebase.signOut().then(function () {
        showToast('Signed out.');
      });
    } else {
      showLogin();
    }
    var passInput = document.getElementById('loginPassword');
    if (passInput) passInput.value = '';
    document.getElementById('loginError').style.display = 'none';
  }

  function bindLoginEvents() {
    var form = document.getElementById('loginForm');
    var toggleBtn = document.getElementById('togglePasswordBtn');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = document.getElementById('loginEmail');
      var email = emailInput ? emailInput.value.trim() : '';
      var password = document.getElementById('loginPassword').value;
      var errBox = document.getElementById('loginError');
      var errText = document.getElementById('loginErrorText');
      var submitBtn = document.getElementById('loginSubmitBtn');

      if (window.eloraFirebase && window.eloraFirebase.isConfigured()) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing In...';
        }
        errBox.style.display = 'none';

        window.eloraFirebase.signIn(email, password).then(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Sign In';
          }
        }).catch(function (err) {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Sign In';
          }
          if (errText) {
            errText.textContent = (err && err.message) ? err.message : 'Invalid email or password.';
          }
          errBox.style.display = 'flex';
          document.getElementById('loginPassword').focus();
        });
      } else {
        if (password === ADMIN_PASSWORD) {
          sessionStorage.setItem(AUTH_KEY, 'true');
          errBox.style.display = 'none';
          showDashboard();
        } else {
          if (errText) errText.textContent = 'Incorrect password. Please try again.';
          errBox.style.display = 'flex';
          document.getElementById('loginPassword').focus();
        }
      }
    });

    toggleBtn.addEventListener('click', function () {
      var input = document.getElementById('loginPassword');
      var icon = toggleBtn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-solid fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fa-solid fa-eye';
      }
    });
  }

  /* ========================================================================
     PRODUCTS DATA (localStorage)
     ======================================================================== */
  function loadProducts() {
    var stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) {
      try {
        products = JSON.parse(stored);
      } catch (e) {
        products = DEFAULT_PRODUCTS.slice();
        saveProducts();
      }
    } else {
      products = DEFAULT_PRODUCTS.slice();
      saveProducts();
    }
  }

  function saveProducts() {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    } catch (e) {
      // Ignore localStorage quota errors
    }
  }

  /* ========================================================================
     DASHBOARD STATS & OVERVIEW
     ======================================================================== */
  function renderStats() {
    var total = products.length;
    var totalValue = products.reduce(function (sum, p) {
      return sum + (Number(p.priceUGX) || 0);
    }, 0);
    var avgPrice = total > 0 ? Math.round(totalValue / total) : 0;

    var valEl = document.getElementById('overviewCatalogValue');
    if (valEl) {
      valEl.textContent = 'UGX ' + Number(totalValue).toLocaleString('en-US');
    }
    var countEl = document.getElementById('overviewCatalogCount');
    if (countEl) {
      countEl.textContent = total + (total === 1 ? ' Product' : ' Active Products') + ' \u2022 Avg: UGX ' + Number(avgPrice).toLocaleString('en-US');
    }

    var categories = { hampers: 0, bags: 0, jewelry: 0, lifestyle: 0 };
    products.forEach(function (p) {
      if (categories.hasOwnProperty(p.category)) {
        categories[p.category]++;
      }
    });

    var grid = document.getElementById('statsGrid');
    if (grid) {
      grid.innerHTML =
        categoryStatCardHTML('Hampers', categories.hampers, total, 'fa-solid fa-gift', 'hampers') +
        categoryStatCardHTML('Luxury Bags', categories.bags, total, 'fa-solid fa-bag-shopping', 'bags') +
        categoryStatCardHTML('Fine Jewelry', categories.jewelry, total, 'fa-solid fa-gem', 'jewelry') +
        categoryStatCardHTML('Lifestyle', categories.lifestyle, total, 'fa-solid fa-leaf', 'lifestyle');
    }

    renderOverviewRecent();
  }

  function categoryStatCardHTML(label, count, total, icon, cls) {
    var pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return '<div class="category-stat-card ' + cls + '">' +
      '<div class="cat-stat-top">' +
        '<div class="cat-stat-icon ' + cls + '"><i class="' + icon + '"></i></div>' +
        '<span class="cat-stat-pct">' + pct + '%</span>' +
      '</div>' +
      '<div class="cat-stat-info">' +
        '<div class="cat-stat-label">' + label + '</div>' +
        '<div class="cat-stat-count">' + count + ' <span>' + (count === 1 ? 'item' : 'items') + '</span></div>' +
      '</div>' +
      '<div class="cat-stat-bar"><div class="cat-stat-fill ' + cls + '" style="width:' + pct + '%;"></div></div>' +
    '</div>';
  }

  function renderOverviewRecent() {
    var container = document.getElementById('overviewRecentGrid');
    if (!container) return;

    if (products.length === 0) {
      container.innerHTML = '<div class="overview-empty-box">' +
        '<i class="fa-solid fa-inbox"></i>' +
        '<p>No products yet. Click "Add New Product" to populate your store.</p>' +
      '</div>';
      return;
    }

    var recents = products.slice(0, 4);
    container.innerHTML = recents.map(function (p) {
      var priceFormatted = 'UGX ' + Number(p.priceUGX).toLocaleString('en-US');
      return '<div class="overview-recent-card">' +
        '<img src="' + escapeHTML(p.image) + '" alt="' + escapeHTML(p.title) + '" class="recent-thumb" onerror="this.src=\'assets/logo.png\'">' +
        '<div class="recent-details">' +
          '<div class="recent-title">' + escapeHTML(p.title) + '</div>' +
          '<div class="recent-meta">' +
            '<span class="recent-cat ' + p.category + '">' + escapeHTML(p.category) + '</span>' +
            '<span class="recent-price">' + priceFormatted + '</span>' +
          '</div>' +
        '</div>' +
        '<button class="recent-edit-btn" onclick="adminApp.editProduct(\'' + escapeHTML(p.id) + '\')" title="Edit Product">' +
          '<i class="fa-solid fa-pen"></i> Edit' +
        '</button>' +
      '</div>';
    }).join('');
  }

  /* ========================================================================
     PRODUCTS TABLE
     ======================================================================== */
  function renderProductsTable(filterQuery) {
    var tbody = document.getElementById('productsTableBody');
    var list = products;
    if (filterQuery && filterQuery.trim().length > 0) {
      var q = filterQuery.trim().toLowerCase();
      list = products.filter(function (p) {
        return (p.title && p.title.toLowerCase().indexOf(q) !== -1) ||
               (p.category && p.category.toLowerCase().indexOf(q) !== -1) ||
               (p.subtitle && p.subtitle.toLowerCase().indexOf(q) !== -1) ||
               (p.keywords && p.keywords.toLowerCase().indexOf(q) !== -1) ||
               (p.tags && p.tags.toLowerCase().indexOf(q) !== -1) ||
               (p.id && p.id.toLowerCase().indexOf(q) !== -1);
      });
    }

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color:#9ca3af;">' +
        '<i class="fa-solid fa-magnifying-glass" style="font-size:2rem; display:block; margin-bottom:12px; color:#d4af37;"></i>' +
        (filterQuery ? 'No products matching "' + escapeHTML(filterQuery) + '".' : 'No products yet. Click "Add New Product" to get started.') + '</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(function (p) {
      var priceFormatted = 'UGX ' + Number(p.priceUGX).toLocaleString('en-US');
      return '<tr>' +
        '<td><img src="' + escapeHTML(p.image) + '" alt="' + escapeHTML(p.title) + '" class="table-thumb" onerror="this.src=\'assets/logo.png\'"></td>' +
        '<td><div class="table-product-title">' + escapeHTML(p.title) + '</div></td>' +
        '<td><span class="table-category ' + p.category + '">' + escapeHTML(p.category) + '</span></td>' +
        '<td class="table-price">' + priceFormatted + '</td>' +
        '<td class="table-badge">' + escapeHTML(p.badge || '') + '</td>' +
        '<td><div class="table-actions">' +
        '<button class="btn-edit" onclick="adminApp.editProduct(\'' + escapeHTML(p.id) + '\')" title="Edit"><i class="fa-solid fa-pen"></i></button>' +
        '<button class="btn-delete" onclick="adminApp.deleteProduct(\'' + escapeHTML(p.id) + '\')" title="Delete"><i class="fa-solid fa-trash-can"></i></button>' +
        '</div></td>' +
        '</tr>';
    }).join('');
  }

  /* ========================================================================
     LIVE STORE PREVIEW ENGINE
     Updates the modal store card preview in real time as the admin edits.
     ======================================================================== */
  function updateLivePreview() {
    var title = (document.getElementById('formTitle_input').value || '').trim() || 'Canan';
    var subtitle = (document.getElementById('formSubtitle').value || '').trim() || 'Its the best';
    var category = (document.getElementById('formCategory').value || 'HAMPERS').toUpperCase();
    var priceVal = parseInt(document.getElementById('formPriceUGX').value, 10);
    var priceText = isNaN(priceVal) || priceVal <= 0 ? 'UGX 0' : 'UGX ' + Number(priceVal).toLocaleString('en-US');
    var badgeText = (document.getElementById('formBadge').value || '').trim();
    var imageVal = (document.getElementById('formImage').value || '').trim() || 'assets/product-bag.jpg';

    var prevTitle = document.getElementById('prevTitle');
    var prevSubtitle = document.getElementById('prevSubtitle');
    var prevCategory = document.getElementById('prevCategory');
    var prevPrice = document.getElementById('prevPrice');
    var prevRating = document.getElementById('prevRating');
    var prevImg = document.getElementById('prevImg');
    var prevBadgeWrap = document.getElementById('prevBadgeWrap');
    var prevBadge = document.getElementById('prevBadge');

    if (prevTitle) prevTitle.textContent = title;
    if (prevSubtitle) prevSubtitle.textContent = subtitle;
    if (prevCategory) prevCategory.textContent = category;
    if (prevPrice) prevPrice.textContent = priceText;
    if (prevRating) prevRating.textContent = '5.0';

    if (prevImg) {
      prevImg.src = imageVal;
      prevImg.onerror = function () {
        this.src = 'assets/logo.png';
      };
    }

    if (prevBadgeWrap && prevBadge) {
      if (badgeText) {
        prevBadgeWrap.style.display = 'flex';
        prevBadge.textContent = badgeText;
        prevBadge.className = 'product-badge gold';
      } else {
        prevBadgeWrap.style.display = 'none';
      }
    }
  }

  /* ========================================================================
     BACKUP CATALOG EXPORT
     Allows downloading full JSON database so admin never loses data.
     ======================================================================== */
  function exportCatalog() {
    try {
      var dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(products, null, 2));
      var downloadAnchor = document.createElement('a');
      var dateStr = new Date().toISOString().slice(0, 10);
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "elora-catalog-backup-" + dateStr + ".json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast('Catalog backup downloaded (' + products.length + ' products).');
    } catch (err) {
      showToast('Failed to export catalog: ' + err.message);
    }
  }

  /* ========================================================================
     PRODUCT FORM (ADD / EDIT)
     Clean, simple boutique product entry.
     ======================================================================== */
  function openProductForm(productId) {
    editingProductId = productId || null;
    var overlay = document.getElementById('productFormOverlay');
    var titleEl = document.getElementById('formTitle');
    var closeBtn = document.getElementById('formCloseBtn');
    var idInput = document.getElementById('formProductId');

    switchSection('products');
    resetForm();

    if (editingProductId) {
      titleEl.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit Product';
      if (closeBtn) closeBtn.style.display = 'inline-flex';
      var p = products.find(function (x) { return x.id === editingProductId; });
      if (p) {
        if (idInput) idInput.value = p.id;
        document.getElementById('formTitle_input').value = p.title || '';
        document.getElementById('formSubtitle').value = p.subtitle || '';
        document.getElementById('formCategory').value = p.category || '';
        document.getElementById('formPriceUGX').value = p.priceUGX || '';
        document.getElementById('formBadge').value = p.badge || '';
        document.getElementById('formImage').value = p.image || '';
        document.getElementById('formDescription').value = p.description || '';

        if (p.image) {
          showImagePreview(p.image);
        }
      }
    } else {
      titleEl.innerHTML = '<i class="fa-solid fa-plus-circle"></i> Add New Product';
      if (closeBtn) closeBtn.style.display = 'none';
      if (idInput) idInput.value = '';
    }

    updateLivePreview();
    if (overlay) {
      overlay.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    var titleInput = document.getElementById('formTitle_input');
    if (titleInput) titleInput.focus();
  }

  function closeProductForm() {
    editingProductId = null;
    var titleEl = document.getElementById('formTitle');
    var closeBtn = document.getElementById('formCloseBtn');
    if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-plus-circle"></i> Add New Product';
    if (closeBtn) closeBtn.style.display = 'none';
    resetForm();
  }

  function resetForm() {
    document.getElementById('productForm').reset();
    var idInput = document.getElementById('formProductId');
    if (idInput) idInput.value = '';
    hideImagePreview();
    updateLivePreview();
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    var title = document.getElementById('formTitle_input').value.trim();
    var subtitle = document.getElementById('formSubtitle').value.trim();
    var category = document.getElementById('formCategory').value;
    var priceUGX = parseInt(document.getElementById('formPriceUGX').value, 10) || 0;
    var badge = document.getElementById('formBadge').value.trim();
    var image = document.getElementById('formImage').value.trim();
    var description = document.getElementById('formDescription').value.trim();

    if (!title || !subtitle || !category) {
      showToast('Please fill in Title, Subtitle, and Category.');
      return;
    }

    var id = document.getElementById('formProductId').value.trim();
    if (!id) {
      var slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      id = slug || ('prod-' + Date.now());
      var counter = 1;
      var originalId = id;
      while (products.some(function (p) { return p.id === id; })) {
        id = originalId + '-' + counter++;
      }
    }

    var productData = {
      id: id,
      title: title,
      subtitle: subtitle,
      category: category,
      priceUGX: priceUGX,
      originalPriceUGX: priceUGX,
      image: image || 'assets/logo.png',
      badge: badge,
      badgeType: 'gold',
      rating: 5.0,
      reviews: 24,
      watermark: '',
      tags: '',
      description: description || subtitle,
      keywords: (title + ' ' + subtitle + ' ' + category).toLowerCase(),
      createdAt: Date.now()
    };

    if (editingProductId) {
      // Update existing
      var idx = products.findIndex(function (p) { return p.id === editingProductId; });
      if (idx !== -1) {
        productData.rating = products[idx].rating || 5.0;
        productData.reviews = products[idx].reviews || 24;
        productData.createdAt = products[idx].createdAt || Date.now();
        products[idx] = productData;
      }
    } else {
      // Add new to top of catalog
      products.unshift(productData);
    }

    saveProducts();
    renderStats();
    renderProductsTable();
    closeProductForm();

    if (window.eloraFirebase && window.eloraFirebase.isConfigured()) {
      window.eloraFirebase.saveProduct(productData).then(function () {
        showToast(editingProductId ? 'Product updated live!' : 'Product published live to all visitors!');
      }).catch(function (err) {
        showToast('Failed to save to Firebase: ' + err.message);
      });
    } else {
      showToast(editingProductId ? 'Product updated locally!' : 'Product added locally!');
    }
  }

  /* ========================================================================
     IMAGE UPLOAD (Cloudinary wioix72z + compressed fallback)
     ======================================================================== */
  function compressAndUseLocalImage(file) {
    var reader = new FileReader();
    reader.onload = function (event) {
      var img = new Image();
      img.onload = function () {
        var maxDim = 900;
        var width = img.width;
        var height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        var canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        var compressedUrl = canvas.toDataURL('image/jpeg', 0.78);
        document.getElementById('formImage').value = compressedUrl;
        showImagePreview(compressedUrl);
        updateLivePreview();
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  function handleImageUpload(e) {
    var file = e.target.files[0];
    if (!file) return;

    if (window.eloraFirebase && typeof window.eloraFirebase.uploadImageToCloudinary === 'function') {
      showToast('Uploading photo to Cloudinary...');
      window.eloraFirebase.uploadImageToCloudinary(file).then(function (secureUrl) {
        document.getElementById('formImage').value = secureUrl;
        showImagePreview(secureUrl);
        updateLivePreview();
        showToast('Photo uploaded to Cloudinary!');
      }).catch(function () {
        compressAndUseLocalImage(file);
      });
    } else {
      compressAndUseLocalImage(file);
    }
  }

  function showImagePreview(src) {
    var container = document.getElementById('imagePreview');
    var img = document.getElementById('imagePreviewImg');
    img.src = src;
    container.style.display = 'inline-block';
  }

  function hideImagePreview() {
    var container = document.getElementById('imagePreview');
    container.style.display = 'none';
    document.getElementById('imagePreviewImg').src = '';
  }

  /* ========================================================================
     DELETE PRODUCT
     ======================================================================== */
  function openDeleteModal(productId) {
    deletingProductId = productId;
    var p = products.find(function (x) { return x.id === productId; });
    var nameEl = document.getElementById('deleteProductName');
    nameEl.textContent = 'Are you sure you want to delete "' + (p ? p.title : productId) + '"? This action cannot be undone.';
    document.getElementById('deleteModal').style.display = 'flex';
  }

  function closeDeleteModal() {
    deletingProductId = null;
    document.getElementById('deleteModal').style.display = 'none';
  }

  function confirmDelete() {
    if (!deletingProductId) return;
    var targetId = deletingProductId;
    products = products.filter(function (p) { return p.id !== targetId; });
    saveProducts();
    renderStats();
    renderProductsTable();
    closeDeleteModal();

    if (window.eloraFirebase && window.eloraFirebase.isConfigured()) {
      window.eloraFirebase.deleteProduct(targetId).then(function () {
        showToast('Product deleted from live store.');
      }).catch(function (err) {
        showToast('Failed to delete from Firebase: ' + err.message);
      });
    } else {
      showToast('Product deleted locally.');
    }
  }

  /* ========================================================================
     DASHBOARD EVENTS
     ======================================================================== */
  function bindDashboardEvents() {
    // Logout buttons
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('topbarLogoutBtn').addEventListener('click', logout);

    // Sidebar navigation
    var sidebarLinks = document.querySelectorAll('.sidebar-link[data-section]');
    sidebarLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var section = link.getAttribute('data-section');
        if (section) {
          switchSection(section);
        }

        // Close mobile sidebar
        document.querySelector('.sidebar').classList.remove('open');
        var overlay = document.querySelector('.sidebar-overlay');
        if (overlay) overlay.classList.remove('open');
      });
    });

    // Mobile sidebar toggle
    document.getElementById('mobileSidebarToggle').addEventListener('click', function () {
      var sidebar = document.querySelector('.sidebar');
      sidebar.classList.toggle('open');

      // Create or toggle overlay
      var overlay = document.querySelector('.sidebar-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', function () {
          sidebar.classList.remove('open');
          overlay.classList.remove('open');
        });
      }
      overlay.classList.toggle('open');
    });

    // Sticky topbar elevation on scroll
    var topbarEl = document.querySelector('.topbar');
    if (topbarEl) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 10) {
          topbarEl.classList.add('scrolled');
        } else {
          topbarEl.classList.remove('scrolled');
        }
      }, { passive: true });
    }

    // Search catalog input
    var searchInput = document.getElementById('adminSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderProductsTable(this.value);
      });
    }

    // Export / Backup catalog button
    var exportBtn = document.getElementById('exportCatalogBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', exportCatalog);
    }

    // Overview buttons
    var ovAddBtn = document.getElementById('overviewAddBtn');
    if (ovAddBtn) {
      ovAddBtn.addEventListener('click', function () {
        openProductForm(null);
      });
    }

    var ovViewAllBtn = document.getElementById('overviewViewAllBtn');
    if (ovViewAllBtn) {
      ovViewAllBtn.addEventListener('click', function () {
        switchSection('products');
      });
    }

    // Add product button
    document.getElementById('addProductBtn').addEventListener('click', function () {
      openProductForm(null);
    });

    // Form events
    document.getElementById('productForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('formCloseBtn').addEventListener('click', closeProductForm);
    document.getElementById('formCancelBtn').addEventListener('click', closeProductForm);
    document.getElementById('formImageUpload').addEventListener('change', handleImageUpload);
    document.getElementById('clearImageBtn').addEventListener('click', function () {
      document.getElementById('formImage').value = '';
      hideImagePreview();
      updateLivePreview();
    });

    // Real-time live store preview listeners
    var previewFields = [
      'formTitle_input',
      'formSubtitle',
      'formCategory',
      'formPriceUGX',
      'formBadge',
      'formImage'
    ];
    previewFields.forEach(function (fieldId) {
      var el = document.getElementById(fieldId);
      if (el) {
        el.addEventListener('input', updateLivePreview);
        el.addEventListener('change', updateLivePreview);
      }
    });

    // Auto slug to hidden formProductId when adding
    document.getElementById('formTitle_input').addEventListener('input', function () {
      if (!editingProductId) {
        var slug = this.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        var hiddenId = document.getElementById('formProductId');
        if (hiddenId) hiddenId.value = slug;
      }
    });

    // Image path input change — update preview
    document.getElementById('formImage').addEventListener('input', function () {
      var val = this.value.trim();
      if (val) {
        showImagePreview(val);
      } else {
        hideImagePreview();
      }
      updateLivePreview();
    });
    document.getElementById('formImage').addEventListener('change', function () {
      var val = this.value.trim();
      if (val) {
        showImagePreview(val);
      } else {
        hideImagePreview();
      }
      updateLivePreview();
    });

    // Delete modal events
    document.getElementById('deleteCancelBtn').addEventListener('click', closeDeleteModal);
    document.getElementById('deleteConfirmBtn').addEventListener('click', confirmDelete);

    // Close delete modal on overlay click
    document.getElementById('deleteModal').addEventListener('click', function (e) {
      if (e.target === this) closeDeleteModal();
    });

    // Keyboard shortcut: Escape to close delete modal or cancel editing
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (document.getElementById('deleteModal').style.display !== 'none') {
          closeDeleteModal();
        } else if (editingProductId) {
          closeProductForm();
        }
      }
    });
  }

  function switchSection(sectionName) {
    if (!sectionName) return;
    // Toggle active section
    document.querySelectorAll('.content-section').forEach(function (sec) {
      sec.classList.remove('active');
    });
    var target = document.getElementById('section' + capitalize(sectionName));
    if (target) target.classList.add('active');

    // Toggle active sidebar link
    document.querySelectorAll('.sidebar-link[data-section]').forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-section') === sectionName);
    });
  }

  /* ========================================================================
     TOAST NOTIFICATION
     ======================================================================== */
  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('adminToast');
    var msgEl = document.getElementById('toastMessage');
    msgEl.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2800);
  }

  /* ========================================================================
     HELPERS
     ======================================================================== */
  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function escapeHTML(str) {
    if (!str) return '';
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  /* ========================================================================
     PUBLIC API — exposed for onclick handlers in HTML
     ======================================================================== */
  window.adminApp = {
    editProduct: function (id) { openProductForm(id); },
    deleteProduct: function (id) { openDeleteModal(id); }
  };

})();
