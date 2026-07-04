(function () {
  "use strict";

  const KEYS = {
    seeded: "restroflow_seeded_v1",
    menu: "restroflow_menu",
    tables: "restroflow_tables",
    orders: "restroflow_orders",
    bills: "restroflow_bills",
    settings: "restroflow_settings"
  };

  const PLACEHOLDER_IMAGE = "assets/images/food-placeholder.svg";
  const ORDER_STATUSES = ["New Order", "Preparing", "Ready", "Served", "Cancelled"];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const defaultSettings = {
    name: "RestroFlow Bistro",
    phone: "+91 98765 43210",
    email: "hello@restroflow.com",
    address: "22 Gourmet Street, Food District, Mumbai",
    gst: "27AAECR1234F1Z5",
    currency: "\u20B9",
    tax: 5,
    theme: "light"
  };

  const defaultMenu = [
    {
      id: "menu-1",
      name: "Paneer Tikka",
      category: "Starter",
      price: 240,
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
      available: true
    },
    {
      id: "menu-2",
      name: "Butter Chicken",
      category: "Main Course",
      price: 420,
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
      available: true
    },
    {
      id: "menu-3",
      name: "Veggie Supreme Pizza",
      category: "Fast Food",
      price: 360,
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
      available: true
    },
    {
      id: "menu-4",
      name: "Mango Mojito",
      category: "Drinks",
      price: 160,
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
      available: true
    },
    {
      id: "menu-5",
      name: "Masala Dosa",
      category: "Special",
      price: 180,
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
      available: true
    },
    {
      id: "menu-6",
      name: "Chocolate Lava Cake",
      category: "Dessert",
      price: 210,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
      available: true
    },
    {
      id: "menu-7",
      name: "Thai Green Curry",
      category: "Main Course",
      price: 390,
      image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
      available: false
    },
    {
      id: "menu-8",
      name: "Loaded Nachos",
      category: "Fast Food",
      price: 260,
      image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80",
      available: true
    }
  ];

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    seedDemoData();
    applyTheme();
    initShell();

    const page = document.body.dataset.page;
    const pageInitializers = {
      login: initLogin,
      dashboard: initDashboard,
      tables: initTables,
      menu: initMenu,
      orders: initOrders,
      kitchen: initKitchen,
      billing: initBilling,
      customers: initCustomers,
      settings: initSettings
    };

    if (pageInitializers[page]) {
      pageInitializers[page]();
    }
  }

  function getData(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function seedDemoData() {
    if (localStorage.getItem(KEYS.seeded)) {
      ensureExistingStores();
      return;
    }

    const tables = createDefaultTables();
    const orders = createDefaultOrders();
    const bills = createDefaultBills(orders);

    saveData(KEYS.settings, defaultSettings);
    saveData(KEYS.menu, defaultMenu);
    saveData(KEYS.tables, tables);
    saveData(KEYS.orders, orders);
    saveData(KEYS.bills, bills);
    localStorage.setItem(KEYS.seeded, "true");
  }

  function ensureExistingStores() {
    if (!localStorage.getItem(KEYS.settings)) saveData(KEYS.settings, defaultSettings);
    if (!localStorage.getItem(KEYS.menu)) saveData(KEYS.menu, defaultMenu);
    if (!localStorage.getItem(KEYS.tables)) saveData(KEYS.tables, createDefaultTables());
    if (!localStorage.getItem(KEYS.orders)) saveData(KEYS.orders, createDefaultOrders());
    if (!localStorage.getItem(KEYS.bills)) saveData(KEYS.bills, []);
  }

  function createDefaultTables() {
    const today = localDate();
    return [
      { id: "table-1", number: 1, capacity: 2, status: "Available", customerName: "", phone: "", date: "", time: "" },
      { id: "table-2", number: 2, capacity: 4, status: "Booked", customerName: "Priya Sharma", phone: "9876543210", date: today, time: "19:30" },
      { id: "table-3", number: 3, capacity: 2, status: "Reserved", customerName: "Aarav Mehta", phone: "9876501234", date: today, time: "20:00" },
      { id: "table-4", number: 4, capacity: 6, status: "Booked", customerName: "Neha Kapoor", phone: "9811122233", date: today, time: "19:45" },
      { id: "table-5", number: 5, capacity: 4, status: "Available", customerName: "", phone: "", date: "", time: "" },
      { id: "table-6", number: 6, capacity: 8, status: "Available", customerName: "", phone: "", date: "", time: "" },
      { id: "table-7", number: 7, capacity: 4, status: "Booked", customerName: "Rohan Iyer", phone: "9898989898", date: today, time: "20:15" },
      { id: "table-8", number: 8, capacity: 2, status: "Reserved", customerName: "Ananya Rao", phone: "9000011111", date: today, time: "21:00" },
      { id: "table-9", number: 9, capacity: 6, status: "Available", customerName: "", phone: "", date: "", time: "" },
      { id: "table-10", number: 10, capacity: 4, status: "Available", customerName: "", phone: "", date: "", time: "" },
      { id: "table-11", number: 11, capacity: 10, status: "Reserved", customerName: "Corporate Dinner", phone: "9888877777", date: today, time: "20:30" },
      { id: "table-12", number: 12, capacity: 2, status: "Available", customerName: "", phone: "", date: "", time: "" }
    ];
  }

  function createDefaultOrders() {
    const now = new Date();
    return [
      {
        id: "ORD-1001",
        customerName: "Priya Sharma",
        phone: "9876543210",
        tableNumber: 2,
        items: [
          { id: "menu-1", name: "Paneer Tikka", quantity: 2, price: 240 },
          { id: "menu-5", name: "Masala Dosa", quantity: 1, price: 180 }
        ],
        amount: 660,
        status: "Ready",
        notes: "Less spicy",
        createdAt: minutesAgo(now, 18).toISOString()
      },
      {
        id: "ORD-1002",
        customerName: "Neha Kapoor",
        phone: "9811122233",
        tableNumber: 4,
        items: [
          { id: "menu-2", name: "Butter Chicken", quantity: 2, price: 420 },
          { id: "menu-4", name: "Mango Mojito", quantity: 3, price: 160 }
        ],
        amount: 1320,
        status: "Preparing",
        notes: "Serve drinks first",
        createdAt: minutesAgo(now, 32).toISOString()
      },
      {
        id: "ORD-1003",
        customerName: "Rohan Iyer",
        phone: "9898989898",
        tableNumber: 7,
        items: [
          { id: "menu-3", name: "Veggie Supreme Pizza", quantity: 1, price: 360 },
          { id: "menu-8", name: "Loaded Nachos", quantity: 2, price: 260 }
        ],
        amount: 880,
        status: "New Order",
        notes: "Extra cheese",
        createdAt: minutesAgo(now, 7).toISOString()
      },
      {
        id: "ORD-1004",
        customerName: "Aarav Mehta",
        phone: "9876501234",
        tableNumber: 3,
        items: [
          { id: "menu-1", name: "Paneer Tikka", quantity: 1, price: 240 },
          { id: "menu-6", name: "Chocolate Lava Cake", quantity: 2, price: 210 }
        ],
        amount: 660,
        status: "Served",
        notes: "Birthday dessert plate",
        createdAt: daysAgo(1).toISOString()
      },
      {
        id: "ORD-1005",
        customerName: "Ananya Rao",
        phone: "9000011111",
        tableNumber: 8,
        items: [
          { id: "menu-2", name: "Butter Chicken", quantity: 1, price: 420 },
          { id: "menu-4", name: "Mango Mojito", quantity: 2, price: 160 }
        ],
        amount: 740,
        status: "Served",
        notes: "",
        createdAt: daysAgo(2).toISOString()
      }
    ];
  }

  function createDefaultBills(orders) {
    return orders
      .filter((order) => order.status === "Served")
      .map((order, index) => {
        const totals = calculateBillTotals(order, index === 0 ? 50 : 0, defaultSettings);
        return {
          id: `BILL-100${index + 1}`,
          orderId: order.id,
          customerName: order.customerName,
          phone: order.phone,
          tableNumber: order.tableNumber,
          items: order.items,
          subtotal: totals.subtotal,
          tax: totals.tax,
          discount: totals.discount,
          total: totals.total,
          paymentMethod: index === 0 ? "UPI" : "Card",
          createdAt: order.createdAt
        };
      });
  }

  function initShell() {
    const page = document.body.dataset.page;
    const activeLink = $(`.sidebar-nav .nav-link[data-nav="${page}"]`);
    if (activeLink) activeLink.classList.add("active");

    const sidebarToggle = $("#sidebarToggle");
    const backdrop = $("#mobileBackdrop");
    if (sidebarToggle) {
      sidebarToggle.addEventListener("click", () => document.body.classList.add("sidebar-open"));
    }
    if (backdrop) {
      backdrop.addEventListener("click", () => document.body.classList.remove("sidebar-open"));
    }
    $$(".sidebar-nav .nav-link").forEach((link) => {
      link.addEventListener("click", () => document.body.classList.remove("sidebar-open"));
    });
  }

  function initLogin() {
    const form = $("#loginForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      localStorage.setItem("restroflow_logged_in", "true");
      window.location.href = "dashboard.html";
    });
  }

  function initDashboard() {
    const orders = getOrders();
    const tables = getTables();
    const bills = getBills();
    const customers = buildCustomerHistory();
    const today = localDate();
    const todayRevenue = bills
      .filter((bill) => localDate(new Date(bill.createdAt)) === today)
      .reduce((sum, bill) => sum + numberValue(bill.total), 0);

    setText("metricTotalOrders", orders.length);
    setText("metricRevenue", currency(todayRevenue));
    setText("metricAvailableTables", tables.filter((table) => table.status === "Available").length);
    setText("metricPendingOrders", orders.filter((order) => !["Served", "Cancelled"].includes(order.status)).length);
    setText("metricCustomers", customers.length);
    setText("metricCompletedOrders", orders.filter((order) => order.status === "Served").length);

    renderSalesOverview(bills, orders);
    renderRecentOrders(orders);
    renderPopularItems(orders);
    renderDashboardTables(tables);
    renderOrderStatusProgress(orders);
  }

  function renderSalesOverview(bills, orders) {
    const container = $("#salesOverview");
    if (!container) return;

    const days = Array.from({ length: 7 }, (_, index) => {
      const date = daysAgo(6 - index);
      const key = localDate(date);
      const total = bills
        .filter((bill) => localDate(new Date(bill.createdAt)) === key)
        .reduce((sum, bill) => sum + numberValue(bill.total), 0);
      const fallbackTotal = orders
        .filter((order) => order.status === "Served" && localDate(new Date(order.createdAt)) === key)
        .reduce((sum, order) => sum + numberValue(order.amount), 0);
      return {
        label: date.toLocaleDateString("en-IN", { weekday: "short" }),
        total: total || fallbackTotal
      };
    });

    const max = Math.max(...days.map((day) => day.total), 1);
    container.innerHTML = "";
    days.forEach((day) => {
      const row = document.createElement("div");
      row.className = "chart-row";
      row.innerHTML = `
        <strong>${escapeHTML(day.label)}</strong>
        <div class="chart-track"><div class="chart-fill"></div></div>
        <span class="text-end">${escapeHTML(currency(day.total))}</span>
      `;
      $(".chart-fill", row).style.setProperty("--bar-value", `${Math.max(8, (day.total / max) * 100)}%`);
      container.appendChild(row);
    });
  }

  function renderRecentOrders(orders) {
    const body = $("#recentOrdersBody");
    if (!body) return;

    const recent = [...orders].sort(sortByNewest).slice(0, 6);
    if (!recent.length) {
      body.innerHTML = emptyTableRow(5, "No orders yet", "New orders will appear here.");
      return;
    }

    body.innerHTML = recent.map((order) => `
      <tr>
        <td><strong>${escapeHTML(order.id)}</strong></td>
        <td>${escapeHTML(order.customerName)}</td>
        <td>Table ${escapeHTML(order.tableNumber)}</td>
        <td>${escapeHTML(currency(order.amount))}</td>
        <td>${statusBadge(order.status)}</td>
      </tr>
    `).join("");
  }

  function renderPopularItems(orders) {
    const container = $("#popularItems");
    if (!container) return;

    const menu = getMenu();
    const itemStats = {};
    orders.forEach((order) => {
      order.items.forEach((item) => {
        if (!itemStats[item.id]) itemStats[item.id] = { ...item, quantity: 0 };
        itemStats[item.id].quantity += numberValue(item.quantity);
      });
    });

    const popular = Object.values(itemStats)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    const list = popular.length ? popular : menu.slice(0, 5).map((item) => ({ ...item, quantity: 0 }));
    container.innerHTML = list.map((item) => {
      const menuItem = menu.find((food) => food.id === item.id) || {};
      return `
        <div class="popular-item">
          <img src="${escapeAttribute(menuItem.image || PLACEHOLDER_IMAGE)}" alt="${escapeAttribute(item.name)}" data-fallback-image>
          <div class="flex-grow-1">
            <strong>${escapeHTML(item.name)}</strong>
            <div class="muted">${escapeHTML(menuItem.category || "Special")}</div>
          </div>
          <span class="category-pill">${item.quantity ? `${escapeHTML(item.quantity)} sold` : "New"}</span>
        </div>
      `;
    }).join("");
    attachImageFallbacks(container);
  }

  function renderDashboardTables(tables) {
    const container = $("#tableStatusCards");
    if (!container) return;

    container.innerHTML = sortTables(tables).slice(0, 8).map((table) => `
      <div class="table-mini">
        <div>
          <strong>Table ${escapeHTML(table.number)}</strong>
          <div class="muted">${escapeHTML(table.capacity)} seats</div>
        </div>
        ${statusBadge(table.status)}
      </div>
    `).join("");
  }

  function renderOrderStatusProgress(orders) {
    const container = $("#orderStatusProgress");
    if (!container) return;

    const total = Math.max(orders.length, 1);
    container.innerHTML = ORDER_STATUSES.map((status) => {
      const count = orders.filter((order) => order.status === status).length;
      const percent = Math.round((count / total) * 100);
      return `
        <div class="status-item">
          <div>
            <strong>${escapeHTML(status)}</strong>
            <div class="muted">${percent}% of orders</div>
          </div>
          <span class="badge text-bg-light">${count}</span>
        </div>
      `;
    }).join("");
  }

  function initTables() {
    const modal = getBootstrapModal("bookingModal");
    const form = $("#bookingForm");
    const openButton = $("#openBookingModal");
    const search = $("#topSearch");

    if (openButton) {
      openButton.addEventListener("click", () => {
        resetBookingForm();
        showBootstrapModal(modal);
      });
    }

    if (form) {
      form.addEventListener("submit", handleBookingSubmit);
    }

    if (search) {
      search.addEventListener("input", () => renderTables(search.value));
    }

    const grid = $("#tablesGrid");
    if (grid) {
      grid.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const id = button.dataset.id;
        if (button.dataset.action === "edit-table") {
          editTableBooking(id, modal);
        }
        if (button.dataset.action === "cancel-booking") {
          cancelTableBooking(id);
        }
      });
    }

    renderTables();
  }

  function resetBookingForm() {
    const form = $("#bookingForm");
    if (form) form.reset();
    setValue("bookingEditId", "");
    setText("bookingModalTitle", "Add Booking");
    setValue("bookingDate", localDate());
    setValue("bookingTime", currentTime());
    setValue("bookingStatus", "Reserved");
  }

  function editTableBooking(id, modal) {
    const table = getTables().find((item) => item.id === id);
    if (!table) return;

    setText("bookingModalTitle", `Edit Table ${table.number}`);
    setValue("bookingEditId", table.id);
    setValue("bookingCustomer", table.customerName || "");
    setValue("bookingPhone", table.phone || "");
    setValue("bookingTable", table.number);
    setValue("bookingCapacity", table.capacity);
    setValue("bookingDate", table.date || localDate());
    setValue("bookingTime", table.time || currentTime());
    setValue("bookingStatus", table.status);
    showBootstrapModal(modal);
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    const modal = getBootstrapModal("bookingModal");
    const editId = valueOf("bookingEditId");
    const number = parseInt(valueOf("bookingTable"), 10);
    const status = valueOf("bookingStatus");
    const tables = getTables();
    const existingIndex = tables.findIndex((table) => table.id === editId || Number(table.number) === number);
    const tableData = {
      id: existingIndex >= 0 ? tables[existingIndex].id : `table-${number}`,
      number,
      capacity: parseInt(valueOf("bookingCapacity"), 10),
      status,
      customerName: status === "Available" ? "" : valueOf("bookingCustomer"),
      phone: status === "Available" ? "" : valueOf("bookingPhone"),
      date: status === "Available" ? "" : valueOf("bookingDate"),
      time: status === "Available" ? "" : valueOf("bookingTime")
    };

    if (existingIndex >= 0) tables[existingIndex] = tableData;
    else tables.push(tableData);

    saveData(KEYS.tables, sortTables(tables));
    hideBootstrapModal(modal);
    renderTables(valueOf("topSearch"));
    showToast("Booking saved successfully.");
  }

  function cancelTableBooking(id) {
    if (!window.confirm("Cancel this table booking?")) return;

    const tables = getTables().map((table) => {
      if (table.id !== id) return table;
      return { ...table, status: "Available", customerName: "", phone: "", date: "", time: "" };
    });
    saveData(KEYS.tables, tables);
    renderTables(valueOf("topSearch"));
    showToast("Booking cancelled.");
  }

  function renderTables(term = "") {
    const grid = $("#tablesGrid");
    if (!grid) return;

    const query = term.trim().toLowerCase();
    const tables = sortTables(getTables()).filter((table) => {
      const haystack = `${table.number} ${table.capacity} ${table.status} ${table.customerName} ${table.phone}`.toLowerCase();
      return haystack.includes(query);
    });

    if (!tables.length) {
      grid.innerHTML = emptyState("No tables found", "Adjust your search or add a new booking.");
      return;
    }

    grid.innerHTML = tables.map((table) => `
      <article class="table-card">
        <div class="table-card-head mb-3">
          <div class="table-number"><i class="bi bi-layout-text-sidebar-reverse"></i><span>Table ${escapeHTML(table.number)}</span></div>
          ${statusBadge(table.status)}
        </div>
        <div class="muted mb-2"><i class="bi bi-people me-2"></i>${escapeHTML(table.capacity)} seats</div>
        <div class="mb-2"><strong>${escapeHTML(table.customerName || "No guest assigned")}</strong></div>
        <div class="muted mb-3">${table.date ? `${escapeHTML(formatDate(table.date))} at ${escapeHTML(table.time)}` : "Available for walk-in"}</div>
        <div class="table-card-actions">
          <button class="btn btn-sm btn-outline-accent" type="button" data-action="edit-table" data-id="${escapeAttribute(table.id)}"><i class="bi bi-pencil-square me-1"></i>Edit</button>
          <button class="btn btn-sm btn-light" type="button" data-action="cancel-booking" data-id="${escapeAttribute(table.id)}"><i class="bi bi-x-circle me-1"></i>Cancel</button>
        </div>
      </article>
    `).join("");
  }

  function initMenu() {
    const modal = getBootstrapModal("menuModal");
    const form = $("#menuForm");
    const openButton = $("#openMenuModal");
    const menuSearch = $("#menuSearch");
    const topSearch = $("#topSearch");
    let activeFilter = "All";

    const syncSearch = (term) => {
      if (menuSearch) menuSearch.value = term;
      if (topSearch) topSearch.value = term;
      renderMenu(activeFilter, term);
    };

    if (openButton) {
      openButton.addEventListener("click", () => {
        resetMenuForm();
        showBootstrapModal(modal);
      });
    }

    if (form) {
      form.addEventListener("submit", handleMenuSubmit);
    }

    if (menuSearch) {
      menuSearch.addEventListener("input", () => syncSearch(menuSearch.value));
    }
    if (topSearch) {
      topSearch.addEventListener("input", () => syncSearch(topSearch.value));
    }

    $$("[data-menu-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.menuFilter;
        $$("[data-menu-filter]").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        renderMenu(activeFilter, valueOf("menuSearch"));
      });
    });

    const grid = $("#menuGrid");
    if (grid) {
      grid.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        if (button.dataset.action === "edit-menu") editMenuItem(button.dataset.id, modal);
        if (button.dataset.action === "delete-menu") deleteMenuItem(button.dataset.id, activeFilter);
      });
    }

    renderMenu(activeFilter);
  }

  function resetMenuForm() {
    const form = $("#menuForm");
    if (form) form.reset();
    setText("menuModalTitle", "Add Food Item");
    setValue("menuEditId", "");
    setValue("foodAvailable", "true");
  }

  function editMenuItem(id, modal) {
    const item = getMenu().find((food) => food.id === id);
    if (!item) return;

    setText("menuModalTitle", `Edit ${item.name}`);
    setValue("menuEditId", item.id);
    setValue("foodName", item.name);
    setValue("foodCategory", item.category);
    setValue("foodPrice", item.price);
    setValue("foodImage", item.image || "");
    setValue("foodAvailable", String(Boolean(item.available)));
    showBootstrapModal(modal);
  }

  function handleMenuSubmit(event) {
    event.preventDefault();
    const modal = getBootstrapModal("menuModal");
    const editId = valueOf("menuEditId");
    const menu = getMenu();
    const item = {
      id: editId || generateId("menu"),
      name: valueOf("foodName"),
      category: valueOf("foodCategory"),
      price: numberValue(valueOf("foodPrice")),
      image: valueOf("foodImage") || PLACEHOLDER_IMAGE,
      available: valueOf("foodAvailable") === "true"
    };

    const index = menu.findIndex((food) => food.id === editId);
    if (index >= 0) menu[index] = item;
    else menu.push(item);

    saveData(KEYS.menu, menu);
    hideBootstrapModal(modal);
    renderMenu(getActiveMenuFilter(), valueOf("menuSearch"));
    showToast(editId ? "Menu item updated." : "Menu item added.");
  }

  function deleteMenuItem(id, activeFilter) {
    if (!window.confirm("Delete this menu item?")) return;
    saveData(KEYS.menu, getMenu().filter((item) => item.id !== id));
    renderMenu(activeFilter, valueOf("menuSearch"));
    showToast("Menu item deleted.", "warning");
  }

  function getActiveMenuFilter() {
    const active = $("[data-menu-filter].active");
    return active ? active.dataset.menuFilter : "All";
  }

  function renderMenu(filter = "All", term = "") {
    const grid = $("#menuGrid");
    if (!grid) return;

    const query = term.trim().toLowerCase();
    const items = getMenu().filter((item) => {
      const matchesFilter = filter === "All" || item.category === filter;
      const matchesSearch = `${item.name} ${item.category} ${item.price}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });

    if (!items.length) {
      grid.innerHTML = emptyState("No menu items found", "Try another category or add a new food item.");
      return;
    }

    grid.innerHTML = items.map((item) => `
      <article class="food-card">
        <img src="${escapeAttribute(item.image || PLACEHOLDER_IMAGE)}" alt="${escapeAttribute(item.name)}" data-fallback-image>
        <div class="food-card-body">
          <div>
            <h3>${escapeHTML(item.name)}</h3>
            <div class="my-2"><span class="category-pill">${escapeHTML(item.category)}</span></div>
            <div class="food-price">${escapeHTML(currency(item.price))}</div>
          </div>
          <div class="text-end">
            ${statusBadge(item.available ? "Available" : "Unavailable")}
            <div class="d-flex gap-2 justify-content-end mt-3">
              <button class="btn btn-sm btn-outline-accent" type="button" data-action="edit-menu" data-id="${escapeAttribute(item.id)}" aria-label="Edit ${escapeAttribute(item.name)}"><i class="bi bi-pencil-square"></i></button>
              <button class="btn btn-sm btn-light" type="button" data-action="delete-menu" data-id="${escapeAttribute(item.id)}" aria-label="Delete ${escapeAttribute(item.name)}"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </article>
    `).join("");
    attachImageFallbacks(grid);
  }

  function initOrders() {
    const modal = getBootstrapModal("orderModal");
    const form = $("#orderForm");
    const openButton = $("#openOrderModal");
    const tableBody = $("#ordersTableBody");
    const search = $("#topSearch");
    let currentItems = [];

    const renderSelectedItems = () => {
      const list = $("#orderItemsList");
      const total = currentItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      setText("orderTotalPreview", currency(total));
      if (!list) return;
      if (!currentItems.length) {
        list.innerHTML = emptyState("No items selected", "Add food items to calculate the order total.");
        return;
      }
      list.innerHTML = currentItems.map((item) => `
        <div class="order-item-row">
          <div><strong>${escapeHTML(item.name)}</strong><div class="muted">${escapeHTML(currency(item.price))} each</div></div>
          <span>x${escapeHTML(item.quantity)}</span>
          <button class="btn btn-sm btn-light" type="button" data-remove-order-item="${escapeAttribute(item.id)}"><i class="bi bi-x-lg"></i></button>
        </div>
      `).join("");
    };

    const resetOrderForm = () => {
      if (form) form.reset();
      currentItems = [];
      populateOrderSelects();
      setValue("orderQuantity", 1);
      renderSelectedItems();
    };

    if (openButton) {
      openButton.addEventListener("click", () => {
        resetOrderForm();
        showBootstrapModal(modal);
      });
    }

    const addButton = $("#addOrderItem");
    if (addButton) {
      addButton.addEventListener("click", () => {
        const menuItem = getMenu().find((item) => item.id === valueOf("orderItemSelect"));
        const quantity = Math.max(1, parseInt(valueOf("orderQuantity"), 10) || 1);
        if (!menuItem) {
          showToast("Select an available food item.", "danger");
          return;
        }

        const existing = currentItems.find((item) => item.id === menuItem.id);
        if (existing) existing.quantity += quantity;
        else currentItems.push({ id: menuItem.id, name: menuItem.name, quantity, price: menuItem.price });

        renderSelectedItems();
      });
    }

    const selectedList = $("#orderItemsList");
    if (selectedList) {
      selectedList.addEventListener("click", (event) => {
        const button = event.target.closest("[data-remove-order-item]");
        if (!button) return;
        currentItems = currentItems.filter((item) => item.id !== button.dataset.removeOrderItem);
        renderSelectedItems();
      });
    }

    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!currentItems.length) {
          showToast("Add at least one item to the order.", "danger");
          return;
        }

        const orders = getOrders();
        const order = {
          id: generateOrderId(),
          customerName: valueOf("orderCustomer"),
          phone: valueOf("orderPhone"),
          tableNumber: parseInt(valueOf("orderTable"), 10),
          items: currentItems,
          amount: currentItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
          status: "New Order",
          notes: valueOf("orderNotes"),
          createdAt: new Date().toISOString()
        };

        orders.unshift(order);
        saveData(KEYS.orders, orders);
        markTableBooked(order);
        hideBootstrapModal(modal);
        renderOrders(valueOf("topSearch"));
        showToast("Order placed and sent to kitchen.");
      });
    }

    if (tableBody) {
      tableBody.addEventListener("change", (event) => {
        const select = event.target.closest(".order-status-select");
        if (!select) return;
        updateOrderStatus(select.dataset.id, select.value);
        renderOrders(valueOf("topSearch"));
      });

      tableBody.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        if (button.dataset.action === "cancel-order") {
          updateOrderStatus(button.dataset.id, "Cancelled");
          renderOrders(valueOf("topSearch"));
        }
      });
    }

    if (search) {
      search.addEventListener("input", () => renderOrders(search.value));
    }

    populateOrderSelects();
    renderSelectedItems();
    renderOrders();
  }

  function populateOrderSelects() {
    const tableSelect = $("#orderTable");
    const itemSelect = $("#orderItemSelect");

    if (tableSelect) {
      tableSelect.innerHTML = sortTables(getTables()).map((table) => `
        <option value="${escapeAttribute(table.number)}">Table ${escapeHTML(table.number)} - ${escapeHTML(table.status)} - ${escapeHTML(table.capacity)} seats</option>
      `).join("");
    }

    if (itemSelect) {
      const available = getMenu().filter((item) => item.available);
      itemSelect.innerHTML = available.length
        ? available.map((item) => `<option value="${escapeAttribute(item.id)}">${escapeHTML(item.name)} - ${escapeHTML(currency(item.price))}</option>`).join("")
        : `<option value="">No available items</option>`;
    }
  }

  function markTableBooked(order) {
    const tables = getTables().map((table) => {
      if (Number(table.number) !== Number(order.tableNumber)) return table;
      return {
        ...table,
        status: "Booked",
        customerName: order.customerName,
        phone: order.phone,
        date: localDate(new Date(order.createdAt)),
        time: currentTime(new Date(order.createdAt))
      };
    });
    saveData(KEYS.tables, tables);
  }

  function updateOrderStatus(id, status) {
    const orders = getOrders().map((order) => order.id === id ? { ...order, status } : order);
    saveData(KEYS.orders, orders);
    showToast(`Order ${id} updated to ${status}.`);
  }

  function renderOrders(term = "") {
    const body = $("#ordersTableBody");
    if (!body) return;

    const query = term.trim().toLowerCase();
    const orders = getOrders().filter((order) => {
      const itemText = order.items.map((item) => item.name).join(" ");
      return `${order.id} ${order.customerName} ${order.phone} ${order.tableNumber} ${order.status} ${itemText}`.toLowerCase().includes(query);
    });

    if (!orders.length) {
      body.innerHTML = emptyTableRow(7, "No orders found", "Create a new order to start the kitchen flow.");
      return;
    }

    body.innerHTML = orders.map((order) => `
      <tr>
        <td><strong>${escapeHTML(order.id)}</strong></td>
        <td>${escapeHTML(order.customerName)}</td>
        <td>Table ${escapeHTML(order.tableNumber)}</td>
        <td>${escapeHTML(order.items.map((item) => `${item.name} x${item.quantity}`).join(", "))}</td>
        <td>${escapeHTML(currency(order.amount))}</td>
        <td>
          <select class="form-select form-select-sm order-status-select" data-id="${escapeAttribute(order.id)}">
            ${ORDER_STATUSES.map((status) => `<option value="${escapeAttribute(status)}"${status === order.status ? " selected" : ""}>${escapeHTML(status)}</option>`).join("")}
          </select>
        </td>
        <td>
          <div class="d-flex gap-2">
            <a class="btn btn-sm btn-outline-accent" href="billing.html?order=${encodeURIComponent(order.id)}"><i class="bi bi-receipt"></i></a>
            <button class="btn btn-sm btn-light" type="button" data-action="cancel-order" data-id="${escapeAttribute(order.id)}"><i class="bi bi-x-circle"></i></button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  function initKitchen() {
    const board = $(".kitchen-board");
    const search = $("#topSearch");

    if (board) {
      board.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action='move-order']");
        if (!button) return;
        updateOrderStatus(button.dataset.id, button.dataset.nextStatus);
        renderKitchen(search ? search.value : "");
      });
    }

    if (search) {
      search.addEventListener("input", () => renderKitchen(search.value));
    }

    renderKitchen();
  }

  function renderKitchen(term = "") {
    const columns = {
      "New Order": $("#kitchenNew"),
      Preparing: $("#kitchenPreparing"),
      Ready: $("#kitchenReady"),
      Served: $("#kitchenServed")
    };
    const countIds = {
      "New Order": "countNewOrder",
      Preparing: "countPreparing",
      Ready: "countReady",
      Served: "countServed"
    };
    const query = term.trim().toLowerCase();
    const orders = getOrders()
      .filter((order) => order.status !== "Cancelled")
      .filter((order) => {
        const itemText = order.items.map((item) => item.name).join(" ");
        return `${order.id} ${order.customerName} ${order.tableNumber} ${order.notes} ${itemText}`.toLowerCase().includes(query);
      });

    Object.entries(columns).forEach(([status, container]) => {
      if (!container) return;
      const statusOrders = orders.filter((order) => order.status === status);
      setText(countIds[status], statusOrders.length);
      if (!statusOrders.length) {
        container.innerHTML = emptyState("No tickets", "Kitchen tickets will show in this lane.");
        return;
      }
      container.innerHTML = statusOrders.map((order) => kitchenCard(order)).join("");
    });
  }

  function kitchenCard(order) {
    const next = {
      "New Order": ["Preparing", "Start Preparing"],
      Preparing: ["Ready", "Mark as Ready"],
      Ready: ["Served", "Mark as Served"]
    }[order.status];

    return `
      <article class="order-card">
        <div class="order-card-head">
          <strong>${escapeHTML(order.id)}</strong>
          ${statusBadge(order.status)}
        </div>
        <div class="muted mt-2"><i class="bi bi-layout-text-sidebar-reverse me-1"></i>Table ${escapeHTML(order.tableNumber)} <span class="mx-1">|</span> ${escapeHTML(formatTime(order.createdAt))}</div>
        <ul class="order-items">
          ${order.items.map((item) => `<li>${escapeHTML(item.name)} x${escapeHTML(item.quantity)}</li>`).join("")}
        </ul>
        <div class="muted mb-3">${escapeHTML(order.notes || "No special notes")}</div>
        ${next ? `<button class="btn btn-sm btn-accent w-100" type="button" data-action="move-order" data-id="${escapeAttribute(order.id)}" data-next-status="${escapeAttribute(next[0])}">${escapeHTML(next[1])}</button>` : `<span class="status-badge status-served"><i class="bi bi-check2-circle"></i>Completed</span>`}
      </article>
    `;
  }

  function initBilling() {
    const orderSelect = $("#billOrderSelect");
    const discountInput = $("#billDiscount");
    const paymentSelect = $("#paymentMethod");
    const generateButton = $("#generateBill");
    const printButton = $("#printInvoice");

    populateBillingOrders();

    const params = new URLSearchParams(window.location.search);
    const orderFromUrl = params.get("order");
    if (orderFromUrl && orderSelect) {
      orderSelect.value = orderFromUrl;
    }

    renderBillView();

    if (orderSelect) orderSelect.addEventListener("change", renderBillView);
    if (discountInput) discountInput.addEventListener("input", renderBillView);
    if (paymentSelect) paymentSelect.addEventListener("change", renderBillView);
    if (generateButton) generateButton.addEventListener("click", generateBill);
    if (printButton) {
      printButton.addEventListener("click", () => {
        window.print();
        showToast("Invoice sent to print.");
      });
    }
  }

  function populateBillingOrders() {
    const select = $("#billOrderSelect");
    if (!select) return;

    const orders = getOrders().filter((order) => order.status !== "Cancelled");
    if (!orders.length) {
      select.innerHTML = `<option value="">No billable orders</option>`;
      return;
    }

    select.innerHTML = orders.map((order) => `
      <option value="${escapeAttribute(order.id)}">${escapeHTML(order.id)} - Table ${escapeHTML(order.tableNumber)} - ${escapeHTML(order.customerName)}</option>
    `).join("");
  }

  function renderBillView() {
    const settings = getSettings();
    const order = getOrders().find((item) => item.id === valueOf("billOrderSelect"));
    const itemsBody = $("#billItemsBody");
    const discount = numberValue(valueOf("billDiscount"));
    const payment = valueOf("paymentMethod") || "Cash";

    setText("invoiceRestaurantName", settings.name);
    setText("invoiceRestaurantAddress", settings.address);
    setText("invoiceRestaurantContact", `${settings.phone} | GST: ${settings.gst}`);
    setText("billPaymentLabel", payment);

    if (!order) {
      setText("billCustomer", "Select order");
      setText("billTable", "-");
      setText("billSubtotal", currency(0));
      setText("billTax", currency(0));
      setText("billDiscountValue", currency(0));
      setText("billGrandTotal", currency(0));
      if (itemsBody) itemsBody.innerHTML = emptyTableRow(4, "No order selected", "Choose an order to preview the invoice.");
      return;
    }

    const totals = calculateBillTotals(order, discount, settings);
    setText("billCustomer", order.customerName);
    setText("billTable", `Table ${order.tableNumber}`);
    setText("billSubtotal", currency(totals.subtotal));
    setText("billTax", currency(totals.tax));
    setText("billDiscountValue", currency(totals.discount));
    setText("billGrandTotal", currency(totals.total));
    setText("invoiceNumber", existingBillLabel(order.id));

    if (itemsBody) {
      itemsBody.innerHTML = order.items.map((item) => `
        <tr>
          <td>${escapeHTML(item.name)}</td>
          <td>${escapeHTML(item.quantity)}</td>
          <td>${escapeHTML(currency(item.price))}</td>
          <td class="text-end">${escapeHTML(currency(item.price * item.quantity))}</td>
        </tr>
      `).join("");
    }
  }

  function generateBill() {
    const order = getOrders().find((item) => item.id === valueOf("billOrderSelect"));
    if (!order) {
      showToast("Select an order before generating a bill.", "danger");
      return;
    }

    const settings = getSettings();
    const totals = calculateBillTotals(order, numberValue(valueOf("billDiscount")), settings);
    const bills = getBills();
    const existingIndex = bills.findIndex((bill) => bill.orderId === order.id);
    const bill = {
      id: existingIndex >= 0 ? bills[existingIndex].id : generateId("BILL"),
      orderId: order.id,
      customerName: order.customerName,
      phone: order.phone,
      tableNumber: order.tableNumber,
      items: order.items,
      subtotal: totals.subtotal,
      tax: totals.tax,
      discount: totals.discount,
      total: totals.total,
      paymentMethod: valueOf("paymentMethod") || "Cash",
      createdAt: new Date().toISOString()
    };

    if (existingIndex >= 0) bills[existingIndex] = bill;
    else bills.unshift(bill);

    saveData(KEYS.bills, bills);
    saveData(KEYS.orders, getOrders().map((item) => item.id === order.id ? { ...item, status: "Served" } : item));
    releaseTable(order.tableNumber);
    renderBillView();
    showToast("Bill generated successfully.");
  }

  function existingBillLabel(orderId) {
    const bill = getBills().find((item) => item.orderId === orderId);
    return bill ? bill.id : "Draft";
  }

  function releaseTable(tableNumber) {
    const tables = getTables().map((table) => {
      if (Number(table.number) !== Number(tableNumber)) return table;
      return { ...table, status: "Available", customerName: "", phone: "", date: "", time: "" };
    });
    saveData(KEYS.tables, tables);
  }

  function initCustomers() {
    const search = $("#customerSearch");
    const topSearch = $("#topSearch");
    const table = $("#customersTableBody");
    const modal = getBootstrapModal("customerBillsModal");

    const syncSearch = (term) => {
      if (search) search.value = term;
      if (topSearch) topSearch.value = term;
      renderCustomers(term);
    };

    if (search) search.addEventListener("input", () => syncSearch(search.value));
    if (topSearch) topSearch.addEventListener("input", () => syncSearch(topSearch.value));

    if (table) {
      table.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action='view-bills']");
        if (!button) return;
        renderCustomerBills(button.dataset.key);
        showBootstrapModal(modal);
      });
    }

    renderCustomers();
  }

  function renderCustomers(term = "") {
    const body = $("#customersTableBody");
    if (!body) return;

    const query = term.trim().toLowerCase();
    const customers = buildCustomerHistory().filter((customer) => {
      return `${customer.name} ${customer.phone} ${customer.favoriteItem}`.toLowerCase().includes(query);
    });

    if (!customers.length) {
      body.innerHTML = emptyTableRow(7, "No customers found", "Orders and bills will build customer history automatically.");
      return;
    }

    body.innerHTML = customers.map((customer) => `
      <tr>
        <td><strong>${escapeHTML(customer.name)}</strong></td>
        <td>${escapeHTML(customer.phone || "-")}</td>
        <td>${escapeHTML(formatDate(customer.lastVisit))}</td>
        <td>${escapeHTML(customer.totalOrders)}</td>
        <td>${escapeHTML(currency(customer.totalSpending))}</td>
        <td>${escapeHTML(customer.favoriteItem || "No favorite yet")}</td>
        <td><button class="btn btn-sm btn-outline-accent" type="button" data-action="view-bills" data-key="${escapeAttribute(customer.key)}"><i class="bi bi-eye me-1"></i>Bills</button></td>
      </tr>
    `).join("");
  }

  function renderCustomerBills(key) {
    const body = $("#customerBillsBody");
    if (!body) return;

    const bills = getBills().filter((bill) => customerKey(bill.customerName, bill.phone) === key);
    const customer = buildCustomerHistory().find((item) => item.key === key);
    setText("customerBillsTitle", customer ? `${customer.name} - Previous Bills` : "Previous Bills");

    if (!bills.length) {
      body.innerHTML = emptyState("No generated bills", "Generate a bill to see invoice history for this customer.");
      return;
    }

    body.innerHTML = `
      <div class="table-responsive">
        <table class="table align-middle">
          <thead><tr><th>Bill</th><th>Order</th><th>Date</th><th>Payment</th><th class="text-end">Total</th></tr></thead>
          <tbody>
            ${bills.map((bill) => `
              <tr>
                <td><strong>${escapeHTML(bill.id)}</strong></td>
                <td>${escapeHTML(bill.orderId)}</td>
                <td>${escapeHTML(formatDate(bill.createdAt))}</td>
                <td>${escapeHTML(bill.paymentMethod)}</td>
                <td class="text-end">${escapeHTML(currency(bill.total))}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function buildCustomerHistory() {
    const orders = getOrders();
    const bills = getBills();
    const billByOrder = new Map(bills.map((bill) => [bill.orderId, bill]));
    const groups = {};

    orders.forEach((order) => {
      const key = customerKey(order.customerName, order.phone);
      if (!groups[key]) {
        groups[key] = {
          key,
          name: order.customerName,
          phone: order.phone,
          lastVisit: order.createdAt,
          totalOrders: 0,
          totalSpending: 0,
          itemCounts: {}
        };
      }

      const group = groups[key];
      group.totalOrders += 1;
      group.lastVisit = new Date(order.createdAt) > new Date(group.lastVisit) ? order.createdAt : group.lastVisit;
      const bill = billByOrder.get(order.id);
      group.totalSpending += bill ? numberValue(bill.total) : numberValue(order.amount);
      order.items.forEach((item) => {
        group.itemCounts[item.name] = (group.itemCounts[item.name] || 0) + numberValue(item.quantity);
      });
    });

    return Object.values(groups)
      .map((customer) => {
        const favorite = Object.entries(customer.itemCounts).sort((a, b) => b[1] - a[1])[0];
        return { ...customer, favoriteItem: favorite ? favorite[0] : "" };
      })
      .sort((a, b) => new Date(b.lastVisit) - new Date(a.lastVisit));
  }

  function initSettings() {
    const settings = getSettings();
    const form = $("#settingsForm");
    setValue("settingName", settings.name);
    setValue("settingPhone", settings.phone);
    setValue("settingEmail", settings.email);
    setValue("settingAddress", settings.address);
    setValue("settingGst", settings.gst);
    setValue("settingCurrency", settings.currency);
    setValue("settingTax", settings.tax);
    setValue("settingTheme", settings.theme);

    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nextSettings = {
        name: valueOf("settingName"),
        phone: valueOf("settingPhone"),
        email: valueOf("settingEmail"),
        address: valueOf("settingAddress"),
        gst: valueOf("settingGst"),
        currency: valueOf("settingCurrency"),
        tax: numberValue(valueOf("settingTax")),
        theme: valueOf("settingTheme")
      };
      saveData(KEYS.settings, nextSettings);
      applyTheme();
      showToast("Settings saved.");
    });
  }

  function getSettings() {
    return getData(KEYS.settings, defaultSettings);
  }

  function getMenu() {
    return getData(KEYS.menu, []);
  }

  function getTables() {
    return getData(KEYS.tables, []);
  }

  function getOrders() {
    return getData(KEYS.orders, []);
  }

  function getBills() {
    return getData(KEYS.bills, []);
  }

  function applyTheme() {
    const settings = getSettings();
    document.documentElement.dataset.theme = settings.theme || "light";
  }

  function calculateBillTotals(order, discountValue, settings = getSettings()) {
    const subtotal = order.items.reduce((sum, item) => sum + numberValue(item.price) * numberValue(item.quantity), 0);
    const tax = Math.round((subtotal * numberValue(settings.tax)) / 100);
    const discount = Math.min(numberValue(discountValue), subtotal + tax);
    return {
      subtotal,
      tax,
      discount,
      total: Math.max(0, subtotal + tax - discount)
    };
  }

  function statusBadge(status) {
    return `<span class="status-badge ${statusClass(status)}">${escapeHTML(status)}</span>`;
  }

  function statusClass(status) {
    const normalized = String(status || "").toLowerCase();
    if (normalized === "unavailable") return "status-inactive";
    return `status-${normalized.replace(/\s+/g, "-")}`;
  }

  function currency(amount) {
    const settings = getSettings();
    const value = numberValue(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
    return `${settings.currency || "\u20B9"}${value}`;
  }

  function numberValue(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  }

  function sortTables(tables) {
    return [...tables].sort((a, b) => Number(a.number) - Number(b.number));
  }

  function sortByNewest(a, b) {
    return new Date(b.createdAt) - new Date(a.createdAt);
  }

  function generateId(prefix) {
    return `${prefix}-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
  }

  function generateOrderId() {
    return `ORD-${Date.now().toString().slice(-6)}`;
  }

  function customerKey(name, phone) {
    return `${String(name || "").trim().toLowerCase()}|${String(phone || "").trim().toLowerCase()}`;
  }

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function setValue(id, value) {
    const element = document.getElementById(id);
    if (element) element.value = value;
  }

  function valueOf(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
  }

  function emptyState(title, message) {
    return `
      <div class="empty-state">
        <i class="bi bi-inbox"></i>
        <strong>${escapeHTML(title)}</strong>
        <div>${escapeHTML(message)}</div>
      </div>
    `;
  }

  function emptyTableRow(colspan, title, message) {
    return `<tr><td colspan="${colspan}">${emptyState(title, message)}</td></tr>`;
  }

  function showToast(message, type = "success") {
    const container = ensureToastContainer();
    const toast = document.createElement("div");
    const safeType = ["success", "warning", "danger", "info"].includes(type) ? type : "success";
    toast.className = `toast align-items-center text-bg-${safeType} border-0`;
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");
    toast.innerHTML = `
      <div class="d-flex">
        <div class="toast-body"><i class="bi bi-check-circle me-2"></i>${escapeHTML(message)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
    container.appendChild(toast);
    if (window.bootstrap && window.bootstrap.Toast) {
      const instance = new window.bootstrap.Toast(toast, { delay: 2600 });
      toast.addEventListener("hidden.bs.toast", () => toast.remove());
      instance.show();
    } else {
      setTimeout(() => toast.remove(), 2600);
    }
  }

  function ensureToastContainer() {
    let container = $(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container position-fixed bottom-0 end-0 p-3";
      document.body.appendChild(container);
    }
    return container;
  }

  function getBootstrapModal(id) {
    const element = document.getElementById(id);
    if (!element || !window.bootstrap || !window.bootstrap.Modal) return null;
    return window.bootstrap.Modal.getOrCreateInstance(element);
  }

  function showBootstrapModal(modal) {
    if (modal) modal.show();
  }

  function hideBootstrapModal(modal) {
    if (modal) modal.hide();
  }

  function attachImageFallbacks(root) {
    $$("img[data-fallback-image]", root).forEach((image) => {
      image.addEventListener("error", () => {
        image.src = PLACEHOLDER_IMAGE;
      }, { once: true });
    });
  }

  function localDate(date = new Date()) {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  function currentTime(date = new Date()) {
    return date.toTimeString().slice(0, 5);
  }

  function minutesAgo(date, minutes) {
    return new Date(date.getTime() - minutes * 60000);
  }

  function daysAgo(days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
  }

  function formatDate(value) {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  function formatTime(value) {
    if (!value) return "-";
    return new Date(value).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#039;"
    }[char]));
  }

  function escapeAttribute(value) {
    return escapeHTML(value);
  }
}());
