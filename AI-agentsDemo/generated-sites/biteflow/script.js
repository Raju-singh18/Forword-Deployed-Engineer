/* ============================================
   BiteFlow — app logic
   ============================================ */

const restaurants = [
  {
    id: 1,
    name: "Tandoori Nights",
    cuisine: "North Indian · Mughlai",
    categories: ["Biryani", "Asian"],
    rating: 4.8,
    reviews: 2841,
    time: 28,
    distance: "1.2 km",
    priceLevel: 2,
    priceLabel: "₹₹",
    veg: true,
    vegan: false,
    isNew: false,
    offer: "40% OFF",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
    description: "Smoky kebabs, buttery naan and slow-cooked biryani made with a family recipe.",
    menu: [
      { name: "Hyderabadi Chicken Dum Biryani", desc: "Spicy, aromatic & served with raita", price: 349, veg: false, image: "https://images.unsplash.com/photo-1563379091339-03247f4ea5cc?auto=format&fit=crop&w=300&q=80" },
      { name: "Paneer Tikka Masala", desc: "Charred paneer in a creamy tomato gravy", price: 299, veg: true, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=300&q=80" },
      { name: "Garlic Butter Naan", desc: "Soft, flaky and brushed with garlic butter", price: 79, veg: true, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 2,
    name: "Napoli Slice Co.",
    cuisine: "Italian · Pizza · Pasta",
    categories: ["Pizza", "Desserts"],
    rating: 4.7,
    reviews: 1920,
    time: 22,
    distance: "800 m",
    priceLevel: 2,
    priceLabel: "₹₹",
    veg: true,
    vegan: true,
    isNew: true,
    offer: "Buy 1 Get 1",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85",
    description: "Wood-fired sourdough pizza, handmade pasta and desserts baked in-house every day.",
    menu: [
      { name: "Truffle Mushroom Pizza", desc: "Wild mushroom, truffle cream & mozzarella", price: 449, veg: true, image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=300&q=80" },
      { name: "Margherita Classica", desc: "San Marzano tomato, basil & fior di latte", price: 329, veg: true, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=300&q=80" },
      { name: "Tiramisu Jar", desc: "Espresso-soaked layers with mascarpone", price: 219, veg: true, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 3,
    name: "Green Bowl Theory",
    cuisine: "Healthy · Continental · Salads",
    categories: ["Healthy", "Breakfast"],
    rating: 4.6,
    reviews: 986,
    time: 25,
    distance: "950 m",
    priceLevel: 2,
    priceLabel: "₹₹",
    veg: true,
    vegan: true,
    isNew: false,
    offer: "20% OFF",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85",
    description: "Colourful power bowls, cold-pressed juices and meals that make you feel good.",
    menu: [
      { name: "Green Goddess Bowl", desc: "Quinoa, avocado, greens & lemon tahini", price: 389, veg: true, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80" },
      { name: "Protein Power Box", desc: "Grilled paneer, chickpeas & roasted seeds", price: 429, veg: true, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80" },
      { name: "Cold Pressed Green Juice", desc: "Cucumber, spinach, apple & ginger", price: 179, veg: true, image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 4,
    name: "The Burger Assembly",
    cuisine: "Burgers · American · Fries",
    categories: ["Burgers"],
    rating: 4.5,
    reviews: 3450,
    time: 19,
    distance: "450 m",
    priceLevel: 1,
    priceLabel: "₹",
    veg: false,
    vegan: false,
    isNew: false,
    offer: "Flat ₹100 OFF",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    description: "Stacked, saucy and crispy — burgers built for big appetites and late nights.",
    menu: [
      { name: "Double Smash Burger", desc: "Two beef patties, cheddar & house sauce", price: 399, veg: false, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=300&q=80" },
      { name: "Crispy Chicken Burger", desc: "Buttermilk chicken, slaw & chipotle mayo", price: 349, veg: false, image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=300&q=80" },
      { name: "Loaded Cheese Fries", desc: "Salted fries, cheese sauce & jalapeños", price: 229, veg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 5,
    name: "Wok & Roll",
    cuisine: "Asian · Chinese · Thai",
    categories: ["Asian"],
    rating: 4.9,
    reviews: 4120,
    time: 31,
    distance: "2.1 km",
    priceLevel: 3,
    priceLabel: "₹₹₹",
    veg: false,
    vegan: false,
    isNew: true,
    offer: "30% OFF",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",
    description: "Wok-tossed classics, fragrant rice and bold flavours with a modern edge.",
    menu: [
      { name: "Sichuan Fire Wok Noodles", desc: "Chilli oil, garlic, peppers & spring onion", price: 479, veg: false, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=300&q=80" },
      { name: "Thai Basil Chicken", desc: "Wok-seared chicken with jasmine rice", price: 529, veg: false, image: "https://images.unsplash.com/photo-1536064564260-e8d8ba5f78a8?auto=format&fit=crop&w=300&q=80" },
      { name: "Crispy Spring Rolls", desc: "Vegetables, glass noodles & plum dip", price: 299, veg: true, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 6,
    name: "Saffron & Co.",
    cuisine: "Mughlai · Kebabs · Curries",
    categories: ["Biryani", "Asian"],
    rating: 4.4,
    reviews: 1587,
    time: 36,
    distance: "2.8 km",
    priceLevel: 3,
    priceLabel: "₹₹₹",
    veg: true,
    vegan: false,
    isNew: false,
    offer: "₹200 OFF",
    image: "https://images.unsplash.com/photo-1563379091339-03247f4ea5cc?auto=format&fit=crop&w=900&q=85",
    description: "Royal Mughlai recipes, slow-cooked curries and melt-in-your-mouth kebabs.",
    menu: [
      { name: "Malai Chicken Tikka", desc: "Creamy cashew marinade with mint chutney", price: 449, veg: false, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=300&q=80" },
      { name: "Kashmiri Zafrani Biryani", desc: "Saffron rice with seasonal vegetables", price: 399, veg: true, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=300&q=80" },
      { name: "Galouti Kebab", desc: "Melt-in-mouth minced mutton patties", price: 549, veg: false, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 7,
    name: "Crisp & Cozy",
    cuisine: "Breakfast · Bakery · Continental",
    categories: ["Breakfast", "Desserts"],
    rating: 4.6,
    reviews: 1104,
    time: 18,
    distance: "600 m",
    priceLevel: 1,
    priceLabel: "₹",
    veg: true,
    vegan: true,
    isNew: true,
    offer: "25% OFF",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    description: "All-day breakfast, flaky pastries and barista coffee for your morning mood.",
    menu: [
      { name: "Belgian Waffle Bowl", desc: "Berry compote, granola & vanilla cream", price: 349, veg: true, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=300&q=80" },
      { name: "Bacon & Cheese Croissant", desc: "Flaky pastry with mature cheddar", price: 249, veg: true, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=300&q=80" },
      { name: "Cold Brew Tonic", desc: "Double shot coffee with tonic & orange", price: 219, veg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 8,
    name: "Chaat Cart",
    cuisine: "Street Food · Snacks · Indian",
    categories: ["Biryani"],
    rating: 4.3,
    reviews: 2210,
    time: 24,
    distance: "1.5 km",
    priceLevel: 1,
    priceLabel: "₹",
    veg: true,
    vegan: false,
    isNew: false,
    offer: "₹99 OFF",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
    description: "Bursting flavours, tangy chutneys and the crunchiest chaat in the neighbourhood.",
    menu: [
      { name: "Dahi Puri Basket", desc: "Six puris, sweet curd & tamarind", price: 199, veg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=300&q=80" },
      { name: "Corn Bhutta Chat", desc: "Charred corn, chaat masala & lemon", price: 179, veg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=300&q=80" },
      { name: "Vada Pav", desc: "Spiced potato fritter in a soft bun", price: 99, veg: true, image: "https://images.unsplash.com/photo-1603332942822-8a3c1b81a3b4?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 9,
    name: "Bao & Bun",
    cuisine: "Asian · Bao · Japanese",
    categories: ["Asian", "Burgers"],
    rating: 4.8,
    reviews: 1672,
    time: 27,
    distance: "1.8 km",
    priceLevel: 2,
    priceLabel: "₹₹",
    veg: false,
    vegan: false,
    isNew: true,
    offer: "20% OFF",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85",
    description: "Soft steamed buns, crunchy dumplings and Asian comfort food done right.",
    menu: [
      { name: "Korean Fried Bao", desc: "Crispy chicken, kimchi & sesame mayo", price: 329, veg: false, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=300&q=80" },
      { name: "Vegetable Tempura Bao", desc: "Crispy veg, pickled slaw & yuzu mayo", price: 289, veg: true, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=300&q=80" },
      { name: "Prawn Gyoza", desc: "Pan-seared dumplings with ponzu dip", price: 349, veg: false, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 10,
    name: "Cocoa Theory",
    cuisine: "Desserts · Bakery · Cafe",
    categories: ["Desserts", "Breakfast"],
    rating: 4.9,
    reviews: 2388,
    time: 20,
    distance: "1.1 km",
    priceLevel: 2,
    priceLabel: "₹₹",
    veg: true,
    vegan: true,
    isNew: false,
    offer: "Buy 1 Get 1",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85",
    description: "Bean-to-bar chocolates, layered cakes and desserts worth sharing (or not).",
    menu: [
      { name: "Molten Chocolate Cake", desc: "Dark chocolate lava & vanilla gelato", price: 289, veg: true, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80" },
      { name: "Brownie Sundae", desc: "Fudgy brownie, vanilla ice cream & fudge", price: 269, veg: true, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80" },
      { name: "Berry Cheesecake Jar", desc: "Vanilla crumb, berry swirl & cream cheese", price: 249, veg: true, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 11,
    name: "Mezze House",
    cuisine: "Lebanese · Mediterranean · Grill",
    categories: ["Healthy", "Asian"],
    rating: 4.4,
    reviews: 1330,
    time: 34,
    distance: "3.2 km",
    priceLevel: 3,
    priceLabel: "₹₹₹",
    veg: true,
    vegan: true,
    isNew: false,
    offer: null,
    image: "https://images.unsplash.com/photo-1544510808-91bcbee1df55?auto=format&fit=crop&w=900&q=85",
    description: "A generous table of hummus, fresh salads, grills and warm flatbreads.",
    menu: [
      { name: "Hummus Mezze Platter", desc: "Three dips, olives, salad & warm pita", price: 449, veg: true, image: "https://images.unsplash.com/photo-1544510808-91bcbee1df55?auto=format&fit=crop&w=300&q=80" },
      { name: "Falafel Wrap", desc: "Crispy falafel, tahini & pickles", price: 329, veg: true, image: "https://images.unsplash.com/photo-1593001874117-c99c800e3ebc?auto=format&fit=crop&w=300&q=80" },
      { name: "Charred Aubergine Bowl", desc: "Tahini, pomegranate & fresh herbs", price: 389, veg: true, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    id: 12,
    name: "Desi Dosa Club",
    cuisine: "South Indian · Dosa · Breakfast",
    categories: ["Breakfast", "Biryani"],
    rating: 4.8,
    reviews: 3021,
    time: 17,
    distance: "350 m",
    priceLevel: 1,
    priceLabel: "₹",
    veg: true,
    vegan: true,
    isNew: false,
    offer: "30% OFF",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=85",
    description: "Crisp dosas, soft idlis and filter coffee — South Indian comfort at its best.",
    menu: [
      { name: "Masala Dosa", desc: "Crisp dosa, potato masala & coconut chutney", price: 219, veg: true, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=300&q=80" },
      { name: "Ghee Roast Dosa", desc: "Slow-roasted, crisp & drenched in ghee", price: 259, veg: true, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=300&q=80" },
      { name: "Idli Sambar Combo", desc: "Two idlis, sambar & coconut chutney", price: 149, veg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&q=80" }
    ]
  }
];

const state = {
  search: "",
  category: "All",
  quick: new Set(),
  price: new Set(),
  diet: new Set(),
  extra: new Set(),
  sort: "recommended",
  visible: 6,
  favorites: new Set(),
  cart: new Map(),
  activeRestaurant: null,
  activeCity: "Mumbai, MH"
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const icon = (name) => `<i data-lucide="${name}"></i>`;

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

/* ---------------- Restaurants ---------------- */
function getFilteredRestaurants() {
  let list = restaurants.filter((r) => {
    if (state.category !== "All" && !r.categories.includes(state.category)) return false;

    if (state.search) {
      const term = state.search.toLowerCase().trim();
      const menuText = r.menu.map((m) => m.name).join(" ").toLowerCase();
      const haystack = `${r.name} ${r.cuisine} ${r.categories.join(" ")} ${menuText}`.toLowerCase();
      if (!haystack.includes(term)) return false;
    }

    if (state.quick.has("rating") && r.rating < 4) return false;
    if (state.quick.has("fast") && r.time > 30) return false;
    if (state.quick.has("veg") && !r.veg) return false;
    if (state.quick.has("offer") && !r.offer) return false;
    if (state.quick.has("new") && !r.isNew) return false;

    if (state.price.size) {
      const level = r.priceLevel;
      const wanted = [...state.price].some(
        (p) => (p === "low" && level === 1) || (p === "mid" && level === 2) || (p === "high" && level === 3)
      );
      if (!wanted) return false;
    }

    if (state.diet.has("veg") && !r.veg) return false;
    if (state.diet.has("vegan") && !r.vegan) return false;
    if (state.extra.has("offers") && !r.offer) return false;
    if (state.extra.has("new") && !r.isNew) return false;

    return true;
  });

  const sorters = {
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    time: (a, b) => a.time - b.time,
    low: (a, b) => a.priceLevel - b.priceLevel || a.time - b.time,
    high: (a, b) => b.priceLevel - a.priceLevel || a.time - b.time,
    recommended: (a, b) => b.rating * 20 + b.reviews / 100 - (a.rating * 20 + a.reviews / 100)
  };
  list = [...list].sort(sorters[state.sort]);
  return list;
}

function restaurantCardHTML(r) {
  const tags = [];
  if (r.offer) tags.push(`<span class="tag tag--offer">${icon("badge-percent")}${r.offer}</span>`);
  if (r.isNew) tags.push(`<span class="tag tag--new">${icon("sparkles")}New</span>`);
  if (r.time <= 22) tags.push(`<span class="tag tag--fast">${icon("zap")}${r.time} min</span>`);

  const isFav = state.favorites.has(r.id);

  return `
    <article class="restaurant-card" data-restaurant="${r.id}" tabindex="0" role="button" aria-label="View ${r.name}">
      <div class="restaurant-card__media">
        <img src="${r.image}" alt="${r.name}" loading="lazy" />
        <div class="restaurant-card__tags">${tags.join("")}</div>
        <button class="restaurant-card__fav ${isFav ? "active" : ""}" data-fav="${r.id}" aria-label="${isFav ? "Remove from" : "Add to"} favourites">
          ${icon("heart")}
        </button>
      </div>
      <div class="restaurant-card__body">
        <div class="restaurant-card__top">
          <h3>${r.name}</h3>
          <span class="restaurant-card__price">${r.priceLabel}</span>
        </div>
        <div class="restaurant-card__cuisine">${r.cuisine}</div>
        <div class="card-rating-row">
          <span class="rating">${icon("star")}${r.rating} <span class="rating__reviews">(${r.reviews.toLocaleString()})</span></span>
          ${r.veg ? '<span class="veg-dot" title="Vegetarian friendly" aria-label="Vegetarian friendly"></span>' : ""}
        </div>
        <div class="restaurant-card__bottom">
          <span class="restaurant-card__delivery">${icon("clock-3")}${r.time} min</span>
          <span class="restaurant-card__distance">${icon("map-pin")}${r.distance}</span>
        </div>
      </div>
    </article>`;
}

function renderRestaurants() {
  const grid = $("#restaurantGrid");
  const filtered = getFilteredRestaurants();
  const visible = filtered.slice(0, state.visible);

  grid.innerHTML = visible.map(restaurantCardHTML).join("");
  $("#visibleCount").textContent = filtered.length;
  $("#emptyState").hidden = filtered.length !== 0;
  $("#loadMore").hidden = visible.length >= filtered.length || filtered.length === 0;

  const city = state.activeCity.split(",")[0];
  $("#resultSummary").textContent = state.search
    ? `Showing results for “${state.search}” near ${city}`
    : `Showing the tastiest places in ${city}`;

  $$(".restaurant-card", grid).forEach((card, index) => {
    card.style.animationDelay = `${Math.min(index, 6) * 45}ms`;
  });

  refreshIcons();
}

function updateFilterCount() {
  const count = state.quick.size + state.price.size + state.diet.size + state.extra.size;
  const badge = $("#activeFilterCount");
  badge.textContent = count;
  badge.style.display = count ? "grid" : "none";
}

/* Keeps every filter control in sync with the state object */
function syncFilterUI() {
  $$("#quickFilters .filter-chip").forEach((chip) => {
    const key = chip.dataset.filter;
    const active = key === "all" ? state.quick.size === 0 : state.quick.has(key);
    chip.classList.toggle("active", active);
  });

  $$('#filterPanel input[type="checkbox"][name="price"]').forEach((input) => {
    input.checked = state.price.has(input.value);
  });
  $$('#filterPanel input[type="checkbox"][name="diet"]').forEach((input) => {
    input.checked = state.diet.has(input.value);
  });
  $$('#filterPanel input[type="checkbox"][name="extra"]').forEach((input) => {
    input.checked = state.extra.has(input.value);
  });
  $$('input[name="sort"]').forEach((input) => {
    input.checked = input.value === state.sort;
  });
  $$(".category-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.category === state.category);
  });

  $("#sortSelect").value = state.sort;
  updateFilterCount();
}

function applyQuickFilter(key) {
  if (key === "all") {
    state.quick.clear();
  } else if (state.quick.has(key)) {
    state.quick.delete(key);
  } else {
    state.quick.add(key);
  }

  state.visible = 6;
  syncFilterUI();
  renderRestaurants();
}

function setSort(value) {
  state.sort = value;
  state.visible = 6;
  syncFilterUI();
  renderRestaurants();
}

function clearAllFilters() {
  state.quick.clear();
  state.price.clear();
  state.diet.clear();
  state.extra.clear();
  state.search = "";
  state.category = "All";
  state.sort = "recommended";
  state.visible = 6;
  $("#headerSearch").value = "";
  syncFilterUI();
  renderRestaurants();
  closeFilterPanel();
}

/* ---------------- Cart ---------------- */
function cartItemKey(restaurantId, menuIndex) {
  return `${restaurantId}-${menuIndex}`;
}

function addToCart(restaurantId, menuIndex) {
  const key = cartItemKey(restaurantId, menuIndex);
  const existing = state.cart.get(key);
  if (existing) {
    existing.qty += 1;
  } else {
    const restaurant = restaurants.find((r) => r.id === restaurantId);
    const item = restaurant.menu[menuIndex];
    state.cart.set(key, {
      key,
      restaurantId,
      menuIndex,
      restaurantName: restaurant.name,
      name: item.name,
      price: item.price,
      image: item.image,
      qty: 1
    });
  }
  updateCartUI();
  renderRestaurantModal(state.activeRestaurant);
  showToast(`${restaurants.find((r) => r.id === restaurantId).menu[menuIndex].name} added to your order`);
}

function changeCartQty(key, delta) {
  const item = state.cart.get(key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart.delete(key);
  updateCartUI();
  if (state.activeRestaurant) renderRestaurantModal(state.activeRestaurant);
}

function removeCartItem(key) {
  state.cart.delete(key);
  updateCartUI();
  if (state.activeRestaurant) renderRestaurantModal(state.activeRestaurant);
}

function cartTotals() {
  let count = 0;
  let subtotal = 0;
  state.cart.forEach((item) => {
    count += item.qty;
    subtotal += item.price * item.qty;
  });
  const deliveryFee = subtotal >= 499 ? 0 : subtotal > 0 ? 39 : 0;
  const discount = subtotal > 0 ? Math.min(150, Math.round(subtotal * 0.1)) : 0;
  return { count, subtotal, deliveryFee, discount, total: subtotal + deliveryFee - discount };
}

function renderCart() {
  const { count, subtotal, deliveryFee, discount, total } = cartTotals();
  const cartItems = $("#cartItems");
  const cartEmpty = $("#cartEmpty");
  const footer = $("#cartFooter");

  $("#cartCount").textContent = count;
  $("#mobileCartCount").textContent = count;
  $("#cartItemTotal").textContent = `(${count})`;

  if (count === 0) {
    cartEmpty.hidden = false;
    cartItems.hidden = true;
    footer.hidden = true;
    return;
  }

  cartEmpty.hidden = true;
  cartItems.hidden = false;
  footer.hidden = false;

  cartItems.innerHTML = [...state.cart.values()]
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item__copy">
          <strong>${item.name}</strong>
          <small>${item.restaurantName}</small>
          <b>₹${(item.price * item.qty).toLocaleString()}</b>
        </div>
        <div class="cart-item__side">
          <div class="quantity">
            <button data-cart-minus="${item.key}" aria-label="Decrease quantity">${icon("minus")}</button>
            <span>${item.qty}</span>
            <button data-cart-plus="${item.key}" aria-label="Increase quantity">${icon("plus")}</button>
          </div>
          <button class="cart-item__remove" data-cart-remove="${item.key}">Remove</button>
        </div>
      </div>`
    )
    .join("");

  $("#subtotal").textContent = `₹${subtotal.toLocaleString()}`;
  $("#deliveryFee").textContent = deliveryFee ? `₹${deliveryFee}` : "FREE";
  $("#discountLine").querySelector("strong").textContent = `− ₹${discount}`;
  $("#totalPay").textContent = `₹${total.toLocaleString()}`;
  refreshIcons();
}

function updateCartUI() {
  renderCart();
}

function openCartDrawer() {
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCartDrawer() {
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  if (!$(".modal:not([hidden])")) document.body.classList.remove("no-scroll");
}

/* ---------------- Restaurant modal ---------------- */
function renderRestaurantModal(id) {
  const r = restaurants.find((item) => item.id === id);
  if (!r) return;
  state.activeRestaurant = id;

  const menuHTML = r.menu
    .map((item, index) => {
      const key = cartItemKey(r.id, index);
      const inCart = state.cart.get(key);
      const action = inCart
        ? `<div class="quantity">
             <button data-menu-minus="${key}" aria-label="Decrease quantity">${icon("minus")}</button>
             <span>${inCart.qty}</span>
             <button data-menu-plus="${key}" aria-label="Increase quantity">${icon("plus")}</button>
           </div>`
        : `<button class="add-btn" data-menu-add="${r.id}-${index}">ADD</button>`;

      return `
        <div class="menu-item">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <div class="menu-item__copy">
            <strong><span class="${item.veg ? "veg-dot" : ""}"></span>${item.name}</strong>
            <small>${item.desc}</small>
            <b>₹${item.price}</b>
          </div>
          <div class="menu-item__action">${action}</div>
        </div>`;
    })
    .join("");

  $("#restaurantModalContent").innerHTML = `
    <div class="restaurant-modal__hero">
      <img src="${r.image}" alt="${r.name}" />
      <div class="restaurant-modal__hero-copy">
        <h2 id="modalRestaurantName">${r.name}</h2>
        <p>${r.cuisine}</p>
      </div>
    </div>
    <div class="restaurant-modal__body">
      <div class="restaurant-modal__meta">
        <div><span>Rating</span><strong style="color:var(--green)">★ ${r.rating} (${r.reviews.toLocaleString()})</strong></div>
        <div><span>Delivery</span><strong>${r.time}–${r.time + 12} min</strong></div>
        <div><span>Price</span><strong>${r.priceLabel}</strong></div>
        <div><span>Distance</span><strong>${r.distance}</strong></div>
      </div>
      <p class="restaurant-modal__desc">${r.description}</p>
      <div class="menu-heading">
        <h3>Popular dishes</h3>
        <span>${r.offer ? `${r.offer} available` : "Made fresh to order"}</span>
      </div>
      <div class="menu-list">${menuHTML}</div>
    </div>`;

  refreshIcons();
}

function openRestaurantModal(id) {
  renderRestaurantModal(id);
  const modal = $("#restaurantModal");
  modal.hidden = false;
  document.body.classList.add("no-scroll");
  setTimeout(() => $(".modal__close", modal)?.focus(), 30);
}

function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  if (!$(".modal:not([hidden])")) document.body.classList.remove("no-scroll");
}

/* ---------------- Filter panel (mobile) ---------------- */
function openFilterPanel() {
  $("#filterPanel").classList.add("open");
  let backdrop = $("#filterBackdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "filterBackdrop";
    backdrop.className = "filter-backdrop";
    document.body.appendChild(backdrop);
    backdrop.addEventListener("click", closeFilterPanel);
  }
  backdrop.classList.add("show");
  document.body.classList.add("no-scroll");
}

function closeFilterPanel() {
  $("#filterPanel").classList.remove("open");
  $("#filterBackdrop")?.classList.remove("show");
  if (!$(".modal:not([hidden])")) document.body.classList.remove("no-scroll");
}

/* ---------------- Toasts ---------------- */
function showToast(message) {
  const region = $("#toastRegion");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `${icon("check-circle-2")}<span>${message}</span>`;
  region.appendChild(toast);
  refreshIcons();
  setTimeout(() => {
    toast.classList.add("leaving");
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

/* ---------------- Location ---------------- */
function openLocationModal() {
  const modal = $("#locationModal");
  modal.hidden = false;
  document.body.classList.add("no-scroll");
  $$("#cityList button").forEach((btn) => btn.classList.toggle("selected", btn.dataset.city === state.activeCity));
  setTimeout(() => $("#citySearch").focus(), 60);
}

function selectCity(city) {
  state.activeCity = city;
  $("#activeLocation").textContent = city.split(",")[0];
  $("#heroLocation").value = city;
  $("#cartLocation").textContent = city;
  state.visible = 6;
  renderRestaurants();
  closeModal($("#locationModal"));
  showToast(`Now delivering to ${city.split(",")[0]}`);
}

/* ---------------- Events ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  refreshIcons();

  // Announcement
  $("#closeAnnouncement").addEventListener("click", () => {
    const bar = $("#announcement");
    bar.style.height = "0";
    bar.style.overflow = "hidden";
    bar.style.transition = "height .3s ease";
    setTimeout(() => bar.remove(), 320);
  });

  // Header scroll state
  const onScroll = () => $("#header").classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  $("#menuButton").addEventListener("click", () => {
    const open = $("#mobileMenu").classList.toggle("open");
    $("#menuButton").setAttribute("aria-expanded", String(open));
    $("#menuButton").innerHTML = icon(open ? "x" : "menu");
    refreshIcons();
  });

  $$("#mobileMenu a").forEach((link) =>
    link.addEventListener("click", () => {
      $("#mobileMenu").classList.remove("open");
      $("#menuButton").innerHTML = icon("menu");
      refreshIcons();
    })
  );

  // Search
  const runSearch = (term) => {
    state.search = term;
    state.visible = 6;
    renderRestaurants();
  };

  $("#headerSearch").addEventListener("input", (e) => runSearch(e.target.value));
  $("#headerSearch").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#restaurants").scrollIntoView({ behavior: "smooth" });
  });

  $("#heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const location = $("#heroLocation").value.trim() || "Mumbai, MH";
    state.activeCity = location;
    $("#activeLocation").textContent = location.split(",")[0];
    $("#cartLocation").textContent = location;
    runSearch($("#headerSearch").value);
    $("#restaurants").scrollIntoView({ behavior: "smooth" });
    showToast(`Showing the best food near ${location.split(",")[0]}`);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      $("#headerSearch").focus();
    }
    if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
      e.preventDefault();
      $("#headerSearch").focus();
    }
  });

  // Categories
  $$(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.category = card.dataset.category;
      state.visible = 6;
      syncFilterUI();
      renderRestaurants();
      $("#restaurants").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Category rail arrows
  $$("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rail = $(`#${btn.dataset.target}`);
      const amount = btn.dataset.scroll === "next" ? 320 : -320;
      rail.scrollBy({ left: amount, behavior: "smooth" });
    });
  });

  // Quick filters
  $$("#quickFilters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => applyQuickFilter(chip.dataset.filter));
  });

  // Sidebar filters
  $$('#filterPanel input[type="checkbox"][name="price"]').forEach((input) =>
    input.addEventListener("change", () => {
      input.checked ? state.price.add(input.value) : state.price.delete(input.value);
      state.visible = 6;
      updateFilterCount();
      renderRestaurants();
    })
  );

  $$('#filterPanel input[type="checkbox"][name="diet"]').forEach((input) =>
    input.addEventListener("change", () => {
      input.checked ? state.diet.add(input.value) : state.diet.delete(input.value);
      state.visible = 6;
      updateFilterCount();
      renderRestaurants();
    })
  );

  $$('#filterPanel input[type="checkbox"][name="extra"]').forEach((input) =>
    input.addEventListener("change", () => {
      input.checked ? state.extra.add(input.value) : state.extra.delete(input.value);
      state.visible = 6;
      updateFilterCount();
      renderRestaurants();
    })
  );

  $$('input[name="sort"]').forEach((input) => input.addEventListener("change", () => setSort(input.value)));
  $("#sortSelect").addEventListener("change", (e) => setSort(e.target.value));

  $("#filterTrigger").addEventListener("click", openFilterPanel);
  $("#clearFilters").addEventListener("click", clearAllFilters);
  $("#resetEmpty").addEventListener("click", clearAllFilters);

  $("#loadMore").addEventListener("click", () => {
    state.visible += 6;
    renderRestaurants();
  });

  // Restaurant cards
  $("#restaurantGrid").addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      e.stopPropagation();
      const id = Number(favBtn.dataset.fav);
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        showToast("Removed from favourites");
      } else {
        state.favorites.add(id);
        showToast("Saved to your favourites");
      }
      favBtn.classList.toggle("active");
      refreshIcons();
      return;
    }
    const card = e.target.closest("[data-restaurant]");
    if (card) openRestaurantModal(Number(card.dataset.restaurant));
  });

  $("#restaurantGrid").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-restaurant]")) {
      e.preventDefault();
      openRestaurantModal(Number(e.target.closest("[data-restaurant]").dataset.restaurant));
    }
  });

  // Menu actions
  $("#restaurantModalContent").addEventListener("click", (e) => {
    const add = e.target.closest("[data-menu-add]");
    const plus = e.target.closest("[data-menu-plus]");
    const minus = e.target.closest("[data-menu-minus]");
    if (add) {
      const [restaurantId, menuIndex] = add.dataset.menuAdd.split("-").map(Number);
      addToCart(restaurantId, menuIndex);
    } else if (plus) {
      changeCartQty(plus.dataset.menuPlus, 1);
    } else if (minus) {
      changeCartQty(minus.dataset.menuMinus, -1);
    }
  });

  // Cart actions
  $("#cartItems").addEventListener("click", (e) => {
    const plus = e.target.closest("[data-cart-plus]");
    const minus = e.target.closest("[data-cart-minus]");
    const remove = e.target.closest("[data-cart-remove]");
    if (plus) changeCartQty(plus.dataset.cartPlus, 1);
    if (minus) changeCartQty(minus.dataset.cartMinus, -1);
    if (remove) removeCartItem(remove.dataset.cartRemove);
  });

  // Cart drawer
  $("#openCart").addEventListener("click", openCartDrawer);
  $("#mobileCart").addEventListener("click", openCartDrawer);
  $("#closeCart").addEventListener("click", closeCartDrawer);
  $("#cartBackdrop").addEventListener("click", closeCartDrawer);
  $("#browseRestaurants").addEventListener("click", () => {
    closeCartDrawer();
    $("#restaurants").scrollIntoView({ behavior: "smooth" });
  });

  // Checkout
  $("#checkoutBtn").addEventListener("click", () => {
    const success = $("#successModal");
    success.hidden = false;
    success.setAttribute("aria-hidden", "false");
    closeCartDrawer();
    state.cart.clear();
    updateCartUI();
    refreshIcons();
  });

  $("#trackOrder").addEventListener("click", () => {
    closeModal($("#successModal"));
    showToast("Live tracking has started");
  });

  // Generic modal dismissal
  $$("[data-close-modal]").forEach((el) =>
    el.addEventListener("click", () => closeModal(el.closest(".modal")))
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal:not([hidden])").forEach((modal) => closeModal(modal));
      closeCartDrawer();
      closeFilterPanel();
    }
  });

  // Location
  $("#openLocation").addEventListener("click", openLocationModal);
  $("#openLocationMobile").addEventListener("click", openLocationModal);
  $$("#cityList button").forEach((btn) => btn.addEventListener("click", () => selectCity(btn.dataset.city)));
  $("#citySearch").addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    $$("#cityList button").forEach((btn) => {
      btn.hidden = !btn.dataset.city.toLowerCase().includes(term);
    });
  });

  // Login
  const openLogin = () => {
    const modal = $("#loginModal");
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    setTimeout(() => $("#phoneInput").focus(), 60);
  };
  $("#loginBtn").addEventListener("click", openLogin);
  $("#mobileLogin").addEventListener("click", openLogin);
  $("#mobileAccount").addEventListener("click", openLogin);
  $("#loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    closeModal($("#loginModal"));
    showToast("You're in! Welcome to BiteFlow.");
  });

  // Collections
  const collectionActions = {
    trending: () => {
      state.quick = new Set(["rating"]);
      state.price.clear();
      state.diet.clear();
      state.extra.clear();
      state.search = "";
      state.category = "All";
      state.sort = "rating";
    },
    date: () => {
      state.quick.clear();
      state.price.clear();
      state.diet.clear();
      state.extra.clear();
      state.search = "";
      state.category = "All";
      state.sort = "time";
    },
    protein: () => {
      state.quick.clear();
      state.price.clear();
      state.diet = new Set(["veg"]);
      state.extra.clear();
      state.search = "";
      state.category = "Healthy";
      state.sort = "recommended";
    },
    budget: () => {
      state.quick.clear();
      state.price = new Set(["low"]);
      state.diet.clear();
      state.extra.clear();
      state.search = "";
      state.category = "All";
      state.sort = "low";
    }
  };

  $$("[data-collection]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const action = collectionActions[link.dataset.collection];
      if (action) action();
      state.visible = 6;
      syncFilterUI();
      renderRestaurants();
      $("#restaurants").scrollIntoView({ behavior: "smooth" });
      showToast("Collection applied to your results");
    });
  });

  // Promo
  $("#promoShop").addEventListener("click", () => {
    state.quick = new Set(["offer"]);
    state.visible = 6;
    syncFilterUI();
    renderRestaurants();
    $("#restaurants").scrollIntoView({ behavior: "smooth" });
  });

  // Newsletter
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#newsletterEmail").value;
    showToast(`Thanks! Food stories are heading to ${email}`);
    $("#newsletterEmail").value = "";
  });

  // Bottom nav
  $$(".mobile-bottom-nav a").forEach((item) => {
    item.addEventListener("click", () => {
      $$(".mobile-bottom-nav a").forEach((a) => a.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // Initial paint
  syncFilterUI();
  renderRestaurants();
  renderCart();
  refreshIcons();
});
