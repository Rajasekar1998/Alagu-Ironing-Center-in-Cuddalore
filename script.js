
/* ==========================================
   ALAGU IRONING CENTER
   Update your confirmed prices and WhatsApp
   number in this file before publishing.
========================================== */

// Add your shop WhatsApp number here.
// Example: "919876543210" (country code + number)
const BUSINESS_WHATSAPP_NUMBER = "";

const CURRENCY = "INR";
const QUICK_SERVICE_CHARGE = 5;

// These are SAMPLE prices in rupees per piece.
// Replace them with your confirmed shop prices.
const CLOTHING_CATEGORIES = [
  // Shirts
  { id: "white-shirt", name: "White Shirt", icon: "👔", price: 15, group: "Shirts" },
  { id: "colour-shirt", name: "Colour Shirt", icon: "👔", price: 15, group: "Shirts" },
  { id: "office-shirt", name: "Office Shirt", icon: "👔", price: 15, group: "Shirts" },
  { id: "tshirt", name: "T-Shirt", icon: "👕", price: 15, group: "Shirts" },

  // Pants and trousers
  { id: "formal-pant", name: "Formal Pant", icon: "👖", price: 15, group: "Pants & Trousers" },
  { id: "trouser", name: "Trouser", icon: "👖", price: 15, group: "Pants & Trousers" },
  { id: "jeans", name: "Jeans", icon: "👖", price: 15, group: "Pants & Trousers" },
  { id: "shorts", name: "Shorts", icon: "🩳", price: 12, group: "Pants & Trousers" },

  // Boys' school uniform
  { id: "school-boy-shirt", name: "Boys School Shirt", icon: "🎒", price: 12, group: "Boys School Uniform" },
  { id: "school-boy-pant", name: "Boys School Pant", icon: "👖", price: 12, group: "Boys School Uniform" },
  { id: "school-boy-shorts", name: "Boys School Shorts", icon: "🩳", price: 12, group: "Boys School Uniform" },

  // Girls' school uniform
  { id: "school-girl-shirt", name: "Girls School Shirt", icon: "🎒", price: 12, group: "Girls School Uniform" },
  { id: "school-skirt", name: "School Skirt", icon: "👗", price: 12, group: "Girls School Uniform" },
  { id: "school-pinafore", name: "School Pinafore", icon: "👗", price: 15, group: "Girls School Uniform" },

  // Sports uniforms
  { id: "sports-tshirt", name: "Sports T-Shirt", icon: "🏃", price: 15, group: "Sports Uniform" },
  { id: "sports-shorts", name: "Sports Shorts", icon: "🩳", price: 12, group: "Sports Uniform" },
  { id: "sports-trackpant", name: "Track Pant", icon: "🏃", price: 15, group: "Sports Uniform" },

  // Sarees
  { id: "regular-saree", name: "Regular Saree", icon: "🥻", price: 25, group: "Sarees" },
  { id: "silk-saree", name: "Silk Saree", icon: "🥻", price: 45, group: "Sarees" },

  // Ladies wear
  { id: "churidar", name: "Churidar / Salwar", icon: "👗", price: 15, group: "Ladies Wear" },
  { id: "top", name: "Top / Blouse", icon: "👚", price: 12, group: "Ladies Wear" },
  { id: "frock", name: "Frock / Dress", icon: "👗", price: 15, group: "Ladies Wear" },

  // Traditional wear
  { id: "dhoti", name: "Dhoti / Veshti", icon: "🧣", price: 15, group: "Traditional Wear" },
  { id: "shirt-dhoti-set", name: "Shirt & Dhoti Set", icon: "🧣", price: 25, group: "Traditional Wear" },

  // Home and other items
  { id: "socks", name: "Socks", icon: "🧦", price: 8, group: "Home & Others" },
  { id: "towel", name: "Towel", icon: "🧺", price: 12, group: "Home & Others" },
  { id: "bedsheet", name: "Bedsheet", icon: "🛏️", price: 20, group: "Home & Others" },
  { id: "pillow-cover", name: "Pillow Cover", icon: "🛏️", price: 10, group: "Home & Others" }
];

const $ = (id) => document.getElementById(id);

const categorySelect = $("categorySelect");
const quantityInput = $("quantityInput");

let order = [];

// Format amount as Indian Rupees
function money(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 2
  }).format(amount);
}

// Load clothing categories into dropdown
function loadCategories() {
  const groups = {};

  CLOTHING_CATEGORIES.forEach((item) => {
    if (!groups[item.group]) {
      groups[item.group] = [];
    }

    groups[item.group].push(item);
  });

  categorySelect.innerHTML = "";

  Object.entries(groups).forEach(([group, items]) => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group;

    items.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = `${item.icon} ${item.name}`;
      optgroup.appendChild(option);
    });

    categorySelect.appendChild(optgroup);
  });

  updatePreview();
}

// Get selected clothing item
function selectedCategory() {
  return CLOTHING_CATEGORIES.find(
    (item) => item.id === categorySelect.value
  );
}

// Update clothing preview
function updatePreview() {
  const item = selectedCategory();

  if (!item) return;

  $("previewIcon").textContent = item.icon;
  $("previewName").textContent = item.name;
  $("previewPrice").textContent =
    `${money(item.price)} per piece (sample rate)`;
}

// Add selected item to order
function addItem() {
  const item = selectedCategory();
  const qty = Math.floor(Number(quantityInput.value));

  if (!item || !Number.isFinite(qty) || qty < 1 || qty > 500) {
    $("orderMessage").textContent =
      "Please enter a quantity between 1 and 500.";
    return;
  }

  const existing = order.find((row) => row.id === item.id);

  if (existing) {
    existing.quantity += qty;
  } else {
    order.push({
      ...item,
      quantity: qty
    });
  }

  quantityInput.value = 1;

  $("orderMessage").textContent =
    `${item.name} added to your order list.`;

  renderOrder();
}

// Display order items
function renderOrder() {
  const list = $("orderItems");

  list.innerHTML = "";
  $("emptyOrder").hidden = order.length > 0;

  order.forEach((item) => {
    const line = document.createElement("div");
    line.className = "order-line";

    const info = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = `${item.icon} ${item.name}`;

    const detail = document.createElement("small");
    detail.textContent =
      `${item.quantity} × ${money(item.price)}`;

    info.append(name, detail);

    const total = document.createElement("span");
    total.className = "line-total";
    total.textContent = money(item.quantity * item.price);

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.name}`);

    remove.addEventListener("click", () => {
      order = order.filter((row) => row.id !== item.id);
      renderOrder();
    });

    line.append(info, total, remove);
    list.appendChild(line);
  });

  const totalPieces = order.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  $("itemCount").textContent = `${totalPieces} pieces`;

  updateTotals();
}

// Calculate subtotal, GST, quick service and final total
function updateTotals() {
  const subtotal = order.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const gstRate = Math.max(0, Number($("gstRate").value) || 0);

  const gst = $("gstToggle").checked
    ? subtotal * gstRate / 100
    : 0;

  const quickCharge = $("quickService").checked
    ? QUICK_SERVICE_CHARGE
    : 0;

  const other = Math.max(
    0,
    Number($("otherCharges").value) || 0
  );

  const grandTotal = subtotal + gst + quickCharge + other;

  $("subtotal").textContent = money(subtotal);
  $("gstAmount").textContent = money(gst);
  $("quickAmount").textContent = money(quickCharge);
  $("grandTotal").textContent = money(grandTotal);
}

// Create order message
function buildOrderText() {
  const name = $("customerName").value.trim() || "Not provided";
  const phone = $("customerPhone").value.trim() || "Not provided";
  const note = $("customerNote").value.trim() || "None";

  const subtotal = order.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const gstRate = Math.max(0, Number($("gstRate").value) || 0);

  const gst = $("gstToggle").checked
    ? subtotal * gstRate / 100
    : 0;

  const quickCharge = $("quickService").checked
    ? QUICK_SERVICE_CHARGE
    : 0;

  const other = Math.max(
    0,
    Number($("otherCharges").value) || 0
  );

  const grandTotal = subtotal + gst + quickCharge + other;

  const lines = order.map((item) =>
    `${item.name}: ${item.quantity} x ${money(item.price)} = ${money(item.quantity * item.price)}`
  );

  return [
    "IRONING ORDER ENQUIRY - ALAGU IRONING CENTER",
    `Customer: ${name}`,
    `Mobile: ${phone}`,
    "",
    ...lines,
    "",
    `Subtotal: ${money(subtotal)}`,
    `GST: ${money(gst)}`,
    `Quick Service: ${money(quickCharge)}`,
    `Other charges: ${money(other)}`,
    `Estimated Total: ${money(grandTotal)}`,
    "",
    `Special instructions: ${note}`,
    "",
    "Please confirm the order and final amount."
  ].join("\n");
}

// Submit order to WhatsApp or copy the enquiry
async function submitOrder() {
  if (!order.length) {
    $("submitMessage").textContent =
      "Please add at least one clothing item first.";
    return;
  }

  const phone = $("customerPhone").value.trim();

  if (phone && !/^[0-9+\-\s]{8,16}$/.test(phone)) {
    $("submitMessage").textContent =
      "Please enter a valid mobile number.";
    return;
  }

  const message = buildOrderText();

  if (BUSINESS_WHATSAPP_NUMBER.trim()) {
    const url =
      `https://wa.me/${BUSINESS_WHATSAPP_NUMBER.trim()}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

    $("submitMessage").textContent =
      "Order details are ready in WhatsApp. Press Send there to submit.";
  } else {
    try {
      await navigator.clipboard.writeText(message);

      $("submitMessage").textContent =
        "Order summary copied. Add your shop WhatsApp number in script.js to enable direct WhatsApp ordering.";
    } catch (error) {
      $("submitMessage").textContent =
        "Copy the order details from the prompt.";

      window.prompt("Copy your order enquiry:", message);
    }
  }
}

// Clear the current order
function clearOrder() {
  order = [];

  renderOrder();

  $("customerName").value = "";
  $("customerPhone").value = "";
  $("customerNote").value = "";

  $("gstToggle").checked = false;
  $("quickService").checked = false;
  $("otherCharges").value = 0;

  $("orderMessage").textContent = "Order list cleared.";
  $("submitMessage").textContent = "";

  updateTotals();
}

// Quantity buttons
$("minusQty").addEventListener("click", () => {
  quantityInput.value = Math.max(
    1,
    Number(quantityInput.value || 1) - 1
  );
});

$("plusQty").addEventListener("click", () => {
  quantityInput.value = Math.min(
    500,
    Number(quantityInput.value || 1) + 1
  );
});

// Event listeners
categorySelect.addEventListener("change", updatePreview);

$("addItemBtn").addEventListener("click", addItem);

["gstToggle", "gstRate", "quickService", "otherCharges"].forEach((id) => {
  $(id).addEventListener("input", updateTotals);
  $(id).addEventListener("change", updateTotals);
});

$("submitOrderBtn").addEventListener("click", submitOrder);
$("clearOrderBtn").addEventListener("click", clearOrder);

// Category cards select the matching item
document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const categoryId = card.dataset.category;

    if (categoryId) {
      categorySelect.value = categoryId;
      updatePreview();
    }
  });
});

// Mobile navigation
$("menuToggle").addEventListener("click", () => {
  const nav = $("mainNav");
  const isOpen = nav.classList.toggle("open");

  $("menuToggle").setAttribute("aria-expanded", String(isOpen));
  $("menuToggle").setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  $("menuToggle").textContent = isOpen ? "✕" : "☰";
});

$("mainNav").querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    $("mainNav").classList.remove("open");
    $("menuToggle").setAttribute("aria-expanded", "false");
    $("menuToggle").setAttribute("aria-label", "Open navigation");
    $("menuToggle").textContent = "☰";
  });
});

// Footer year
$("year").textContent = new Date().getFullYear();

// Initial page setup
loadCategories();
renderOrder();
updateTotals();
