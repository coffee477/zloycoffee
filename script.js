const BRANCHES = [
  {
    id: "narimanov",
    name: "Zloy Coffee — Nərimanov",
    address: "Nərimanov r., Nərimanov m/s yaxınlığı, Bakı",
    phone: "+994 51 601 19 19",
    whatsapp: "994516011919",
    rating: "★★★★★ 4.9"
  },
  {
    id: "ahmedli",
    name: "Zloy Coffee — Əhmədli",
    address: "Xətai r., Əhmədli m/s yaxınlığı, Bakı",
    phone: "+994 51 601 19 19",
    whatsapp: "994516011919",
    rating: "★★★★★ 4.8"
  },
  {
    id: "inshaatchilar",
    name: "Zloy Coffee — İnşaatçılar Pr. 33",
    address: "Yasamal r., İnşaatçılar pr. 33, Bakı",
    phone: "+994 51 601 19 19",
    whatsapp: "994516011919",
    rating: "★★★★★ 4.8"
  },
  {
    id: "azneft",
    name: "Zloy Coffee — Azneft dairəsi",
    address: "Səbail r., Azneft dairəsi, Bakı",
    phone: "+994 51 601 19 19",
    whatsapp: "994516011919",
    rating: "★★★★★ 4.9"
  },
  {
    id: "sahil",
    name: "Zloy Coffee — Sahil",
    address: "Səbail r., Sahil m/s yaxınlığı, Bakı",
    phone: "+994 51 601 19 19",
    whatsapp: "994516011919",
    rating: "★★★★★ 4.8"
  }
];

const MENU_DATA = [
  {
    group: "hot",
    title: "İSTİ (HOT)",
    items: [
      {
        name: "Turkish Coffee",
        prices: [7],
        img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Americano",
        prices: [6, 8],
        sizes: ["Kiçik", "Böyük"],
        img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Espresso",
        prices: [5, 6],
        sizes: ["Single", "Double"],
        img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Cappuccino",
        prices: [7, 9],
        sizes: ["Standart", "Böyük"],
        img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Latte",
        prices: [7, 9],
        sizes: ["Standart", "Böyük"],
        img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Matcha Latte",
        prices: [10],
        img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Raf / Zloy Raf",
        prices: [8, 10],
        sizes: ["Raf", "Zloy Raf"],
        img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Flat White",
        prices: [7, 9],
        sizes: ["Standart", "Böyük"],
        img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Kakao Zloy",
        prices: [10],
        img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Mocaccino Zloy",
        prices: [13],
        img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Premial çaylar",
        prices: [8],
        img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Filtr Coffee (500 ml)",
        prices: [10],
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Hot Chocolate",
        prices: [10],
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=650&q=80"
      }
    ]
  },
  {
    group: "ice",
    title: "SOYUQ (ICE)",
    items: [
      {
        name: "Americano (500 ml)",
        prices: [9],
        img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Latte (500 ml)",
        prices: [10],
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Raf (500 ml)",
        prices: [12],
        img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Kakao (500 ml)",
        prices: [10],
        img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Limonad Zloy (500 ml)",
        prices: [8],
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Mocaccino (500 ml)",
        prices: [13],
        img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Milkshake (500 ml)",
        prices: [13],
        img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=650&q=80"
      },
      {
        name: "Alternativ süd (+3)",
        prices: [3],
        img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=650&q=80"
      }
    ]
  }
];

let cart = [];

const menuContainer = document.getElementById("menuContainer");
const filterBtns = document.querySelectorAll(".f-btn");
const branchesGrid = document.getElementById("branchesGrid");
const orderBranchSelect = document.getElementById("orderBranchSelect");
const orderBranchMeta = document.getElementById("orderBranchMeta");
const resBranch = document.getElementById("resBranch");
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

function notify(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(notify._t);
  notify._t = setTimeout(() => toast.classList.remove("show"), 1900);
}

function priceLabel(prices) {
  return prices.length > 1 ? `${prices[0]} ₼ / ${prices[1]} ₼` : `${prices[0]} ₼`;
}

function renderBranches() {
  branchesGrid.innerHTML = BRANCHES.map(
    (b) => `
      <article class="branch-card">
        <div>
          <div class="stars">${b.rating}</div>
          <h3>${b.name}</h3>
          <p>${b.address}</p>
        </div>
        <div>
          <div class="branch-phone">${b.phone}</div>
        </div>
      </article>
    `
  ).join("");

  const opts = BRANCHES.map((b) => `<option value="${b.id}">${b.name}</option>`).join("");
  orderBranchSelect.innerHTML = opts;
  resBranch.innerHTML = opts;
  updateOrderBranchMeta();
}

function updateOrderBranchMeta() {
  const b = BRANCHES.find((x) => x.id === orderBranchSelect.value) || BRANCHES[0];
  orderBranchMeta.textContent = `${b.address} • ${b.phone}`;
}

orderBranchSelect.addEventListener("change", updateOrderBranchMeta);

function renderMenu(group = "all") {
  const list = group === "all" ? MENU_DATA : MENU_DATA.filter((g) => g.group === group);

  menuContainer.innerHTML = list
    .map(
      (g, gIdx) => `
      <div class="group-box">
        <h3 class="group-title">${g.title}</h3>
        <div class="cards-grid">
          ${g.items
            .map((item, iIdx) => {
              const uid = `${g.group}-${gIdx}-${iIdx}`;
              const multi = item.prices.length > 1;
              const selectHtml = multi
                ? `
                  <select class="size-sel" id="sz-${uid}">
                    ${item.prices
                      .map((p, idx) => `<option value="${p}">${item.sizes[idx]} — ${p} ₼</option>`)
                      .join("")}
                  </select>
                `
                : "";

              return `
                <article class="item-card">
                  <div class="thumb-wrap">
                    <img
                      src="${item.img}"
                      alt="${item.name}"
                      loading="lazy"
                      onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=650&q=80'"
                    />
                  </div>
                  <div class="item-body">
                    <div>
                      <div class="item-head">
                        <h4>${item.name}</h4>
                        <span class="price-tag">${priceLabel(item.prices)}</span>
                      </div>
                      ${selectHtml}
                    </div>
                    <button class="add-btn" onclick="addToCart('${uid}', '${item.name.replace(/'/g, "\\'")}', ${item.prices[0]}, ${multi})">
                      Səbətə əlavə et
                    </button>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(uid, name, basePrice, multi) {
  let price = basePrice;
  let extra = "";

  if (multi) {
    const sel = document.getElementById(`sz-${uid}`);
    if (sel) {
      price = Number(sel.value);
      extra = ` (${sel.options[sel.selectedIndex].text.split("—")[0].trim()})`;
    }
  }

  const title = `${name}${extra}`;
  const existing = cart.find((c) => c.title === title);
  if (existing) existing.qty += 1;
  else cart.push({ title, price, qty: 1 });

  renderCart();
  notify(`${title} səbətə əlavə olundu`);
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const sum = cart.reduce((s, x) => s + x.price * x.qty, 0);
  cartCount.textContent = count;
  cartTotal.textContent = `${sum} ₼`;

  if (!cart.length) {
    cartList.innerHTML = `<p style="color:#c2b3a3;text-align:center;margin-top:36px;">Səbət boşdur.</p>`;
    return;
  }

  cartList.innerHTML = cart
    .map(
      (x, idx) => `
      <div class="c-row">
        <div>
          <strong>${x.title}</strong>
          <div style="font-size:0.8rem;color:#c2b3a3;">${x.price} ₼</div>
        </div>
        <div class="c-qty">
          <button onclick="changeQty(${idx}, -1)">−</button>
          <span>${x.qty}</span>
          <button onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.group);
  });
});

const toggleDrawer = (open) => {
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
};

document.getElementById("openCart").addEventListener("click", () => toggleDrawer(true));
document.getElementById("closeCart").addEventListener("click", () => toggleDrawer(false));
overlay.addEventListener("click", () => toggleDrawer(false));

document.getElementById("clearCart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

document.getElementById("sendOrderWa").addEventListener("click", () => {
  if (!cart.length) return notify("Əvvəlcə səbətə məhsul əlavə et");
  const branch = BRANCHES.find((b) => b.id === orderBranchSelect.value) || BRANCHES[0];
  const cleanWa = branch.whatsapp.replace(/\D/g, "");
  const lines = cart.map((x) => `• ${x.title} x${x.qty} — ${x.price * x.qty} ₼`);
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const msg = encodeURIComponent(
    `Salam ${branch.name}!\nSifarişim:\n${lines.join("\n")}\n\nCəmi: ${total} ₼`
  );
  window.open(`https://wa.me/${cleanWa}?text=${msg}`, "_blank");
});

document.getElementById("resForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const branch = BRANCHES.find((b) => b.id === resBranch.value) || BRANCHES[0];
  const cleanWa = branch.whatsapp.replace(/\D/g, "");
  const name = document.getElementById("resName").value.trim();
  const date = document.getElementById("resDate").value;
  const time = document.getElementById("resTime").value;
  const guests = document.getElementById("resGuests").value;

  const msg = encodeURIComponent(
    `Salam ${branch.name}!\nMasa rezervasiyası:\n• Ad: ${name}\n• Tarix: ${date}\n• Saat: ${time}\n• Qonaq sayı: ${guests}`
  );
  window.open(`https://wa.me/${cleanWa}?text=${msg}`, "_blank");
});

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById("topMeter").style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
  document.getElementById("header").classList.toggle("stuck", y > 20);
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        io.unobserve(en.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

renderBranches();
renderMenu("all");
renderCart();