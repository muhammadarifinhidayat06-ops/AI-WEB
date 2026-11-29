const analyticsData = {
  "7d": {
    revenue: "Rp 36.450.000",
    revTrend: "+11.4%",
    orders: "312",
    ordTrend: "+6.2%",
    aov: "Rp 116.820",
    aovTrend: "+4.8%",
    conv: "3.92%",
    convTrend: "+0.3%",
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    actual: [4.2, 5.1, 4.8, 6.0, 5.7, 5.2, 5.45],
    target: [4.0, 4.5, 4.6, 5.0, 5.2, 5.0, 5.1]
  },
  "30d": {
    revenue: "Rp 148.500.000",
    revTrend: "+14.2%",
    orders: "1.284",
    ordTrend: "+8.6%",
    aov: "Rp 115.650",
    aovTrend: "+5.1%",
    conv: "3.84%",
    convTrend: "+0.4%",
    labels: ["Mgg 1", "Mgg 2", "Mgg 3", "Mgg 4"],
    actual: [31.5, 36.2, 38.8, 42.0],
    target: [30.0, 33.0, 35.5, 38.0]
  },
  "12m": {
    revenue: "Rp 1.642.000.000",
    revTrend: "+24.8%",
    orders: "14.120",
    ordTrend: "+19.3%",
    aov: "Rp 116.280",
    aovTrend: "+4.6%",
    conv: "4.10%",
    convTrend: "+0.7%",
    labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
    actual: [108, 114, 122, 119, 131, 138, 135, 144, 149, 154, 161, 167],
    target: [100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155]
  }
};

const categoryData = [
  { name: "Web Template Pro", share: 46, color: "#1e352f" },
  { name: "UI Kit & Sistem Desain", share: 32, color: "#3d6b5e" },
  { name: "Konsultasi & Kustom", share: 22, color: "#b07d3b" }
];

const transactions = [
  { id: "#AWC-1094", customer: "Raka Pratama", product: "Minimal Portfolio Kit", date: "29 Nov 2026", status: "Selesai", amount: "Rp 450.000" },
  { id: "#AWC-1093", customer: "Nadia Kusuma", product: "SaaS Dashboard UI", date: "29 Nov 2026", status: "Selesai", amount: "Rp 780.000" },
  { id: "#AWC-1092", customer: "Dimas Saputra", product: "Landing Page Studio", date: "28 Nov 2026", status: "Proses", amount: "Rp 350.000" },
  { id: "#AWC-1091", customer: "Siti Rahmawati", product: "Enterprise Design System", date: "28 Nov 2026", status: "Selesai", amount: "Rp 1.250.000" },
  { id: "#AWC-1090", customer: "Arief Budiman", product: "Minimal Portfolio Kit", date: "27 Nov 2026", status: "Selesai", amount: "Rp 450.000" },
  { id: "#AWC-1089", customer: "Clara Wijaya", product: "E-Commerce Clean UI", date: "27 Nov 2026", status: "Proses", amount: "Rp 620.000" }
];

/* 1. Ambient 3D Rotating Icosahedron Wireframe on Canvas */
function initAmbient3D() {
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Golden Ratio Icosahedron Vertices
  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1,  t,  0], [ 1,  t,  0], [-1, -t,  0], [ 1, -t,  0],
    [ 0, -1,  t], [ 0,  1,  t], [ 0, -1, -t], [ 0,  1, -t],
    [ t,  0, -1], [ t,  0,  1], [-t,  0, -1], [-t,  0,  1]
  ];

  // Edges connecting vertices at distance 2
  const edges = [];
  for (let i = 0; i < rawVerts.length; i++) {
    for (let j = i + 1; j < rawVerts.length; j++) {
      const dx = rawVerts[i][0] - rawVerts[j][0];
      const dy = rawVerts[i][1] - rawVerts[j][1];
      const dz = rawVerts[i][2] - rawVerts[j][2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (Math.abs(dist - 2) < 0.05) edges.push([i, j]);
    }
  }

  let angleX = 0.4;
  let angleY = 0.2;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / width - 0.5) * 0.6;
    mouseY = (e.clientY / height - 0.5) * 0.6;
  });

  function project([x, y, z], ax, ay, scale, cx, cy) {
    // Rotate Y
    const cosY = Math.cos(ay), sinY = Math.sin(ay);
    const x1 = x * cosY - z * sinY;
    const z1 = z * cosY + x * sinY;
    // Rotate X
    const cosX = Math.cos(ax), sinX = Math.sin(ax);
    const y2 = y * cosX - z1 * sinX;
    const z2 = z1 * cosX + y * sinX;

    const fov = 4.2;
    const factor = fov / (fov + z2);
    return {
      px: cx + x1 * scale * factor,
      py: cy + y2 * scale * factor,
      depth: z2
    };
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    angleY += 0.0022;
    angleX += 0.0011;

    const curX = angleX + mouseY * 0.35;
    const curY = angleY + mouseX * 0.35;
    const scale = Math.min(width, height) * 0.23;
    const cx = width * 0.84;
    const cy = height * 0.28;

    const projected = rawVerts.map(v => project(v, curX, curY, scale, cx, cy));

    ctx.lineWidth = 1;
    edges.forEach(([i, j]) => {
      const p1 = projected[i];
      const p2 = projected[j];
      ctx.strokeStyle = "rgba(176, 125, 59, 0.14)";
      ctx.beginPath();
      ctx.moveTo(p1.px, p1.py);
      ctx.lineTo(p2.px, p2.py);
      ctx.stroke();
    });

    projected.forEach(p => {
      ctx.fillStyle = "rgba(30, 53, 47, 0.22)";
      ctx.beginPath();
      ctx.arc(p.px, p.py, 2.3, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }
  animate();
}

/* 2. Interactive 3D Tilt & Glare for Cards */
function init3DTilt() {
  document.querySelectorAll(".tilt-card").forEach(card => {
    const glare = card.querySelector(".card-glare");
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.7), transparent 65%)`;
      }
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });

  document.querySelectorAll(".tilt-card-soft").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -2.2;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 2.2;
      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  });
}

/* 3. Render Line Chart (SVG) */
function renderLineChart(periodKey) {
  const svg = document.getElementById("revenueChart");
  const tooltip = document.getElementById("chartTooltip");
  const data = analyticsData[periodKey];
  const width = 720;
  const height = 260;
  const pad = { top: 24, right: 24, bottom: 34, left: 44 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allVals = [...data.actual, ...data.target];
  const maxVal = Math.max(...allVals) * 1.12;
  const minVal = 0;

  const getX = (i) => pad.left + (i / (data.labels.length - 1)) * plotW;
  const getY = (v) => pad.top + plotH - ((v - minVal) / (maxVal - minVal)) * plotH;

  let svgContent = `
    <defs>
      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e352f" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#1e352f" stop-opacity="0.0" />
      </linearGradient>
    </defs>
  `;

  const steps = 4;
  for (let s = 0; s <= steps; s++) {
    const val = (maxVal / steps) * s;
    const y = getY(val);
    svgContent += `
      <line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="rgba(27,34,30,0.08)" stroke-dasharray="4 4" />
      <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="#8a918c" font-size="11">${Math.round(val)}jt</text>
    `;
  }

  const targetPoints = data.target.map((v, i) => `${getX(i)},${getY(v)}`).join(" L ");
  svgContent += `<path d="M ${targetPoints}" fill="none" stroke="#b07d3b" stroke-width="2" stroke-dasharray="5 5" opacity="0.8" />`;

  const actualCoords = data.actual.map((v, i) => ({ x: getX(i), y: getY(v), val: v, label: data.labels[i] }));
  const linePath = actualCoords.map(p => `${p.x},${p.y}`).join(" L ");
  const areaPath = `M ${actualCoords[0].x},${pad.top + plotH} L ${linePath} L ${actualCoords[actualCoords.length - 1].x},${pad.top + plotH} Z`;

  svgContent += `
    <path d="${areaPath}" fill="url(#areaGrad)" />
    <path d="M ${linePath}" fill="none" stroke="#1e352f" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
  `;

  actualCoords.forEach((p, idx) => {
    svgContent += `
      <text x="${p.x}" y="${height - 10}" text-anchor="middle" fill="#525b56" font-size="11.5">${p.label}</text>
      <circle class="data-point" data-idx="${idx}" cx="${p.x}" cy="${p.y}" r="5" fill="#fffdf9" stroke="#1e352f" stroke-width="2.5" style="cursor:pointer;" />
    `;
  });

  svg.innerHTML = svgContent;

  svg.querySelectorAll(".data-point").forEach(pt => {
    pt.addEventListener("mouseenter", (e) => {
      const i = Number(e.target.dataset.idx);
      const item = actualCoords[i];
      tooltip.hidden = false;
      tooltip.innerHTML = `<strong>${item.label}</strong> &bull; Rp ${item.val} Juta`;
      const rect = svg.getBoundingClientRect();
      tooltip.style.left = `${item.x * (rect.width / width)}px`;
      tooltip.style.top = `${item.y * (rect.height / height)}px`;
    });
    pt.addEventListener("mouseleave", () => {
      tooltip.hidden = true;
    });
  });
}

/* 4. Render Donut Chart */
function renderDonutChart() {
  const svg = document.getElementById("donutChart");
  const list = document.getElementById("categoryList");
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  let circles = "";
  let listHtml = "";

  categoryData.forEach(cat => {
    const dash = (cat.share / 100) * circumference;
    circles += `
      <circle
        cx="100" cy="100" r="${radius}"
        fill="transparent"
        stroke="${cat.color}"
        stroke-width="21"
        stroke-dasharray="${dash} ${circumference - dash}"
        stroke-dashoffset="${-offset}"
        transform="rotate(-90 100 100)"
      />
    `;
    offset += dash;

    listHtml += `
      <li>
        <span class="cat-left">
          <i class="cat-swatch" style="background:${cat.color}"></i>
          ${cat.name}
        </span>
        <span class="cat-val">${cat.share}%</span>
      </li>
    `;
  });

  svg.innerHTML = circles;
  list.innerHTML = listHtml;
}

/* 5. Render Transactions */
function renderTransactions(filterText = "") {
  const tbody = document.getElementById("transactionBody");
  const query = filterText.toLowerCase().trim();
  const filtered = transactions.filter(t =>
    t.id.toLowerCase().includes(query) ||
    t.customer.toLowerCase().includes(query) ||
    t.product.toLowerCase().includes(query)
  );

  tbody.innerHTML = filtered.map(t => `
    <tr>
      <td class="order-id">${t.id}</td>
      <td>${t.customer}</td>
      <td>${t.product}</td>
      <td>${t.date}</td>
      <td>
        <span class="status-tag ${t.status === "Selesai" ? "done" : "process"}">${t.status}</span>
      </td>
      <td class="text-right order-id">${t.amount}</td>
    </tr>
  `).join("");
}

function updateDashboard(period) {
  const d = analyticsData[period];
  document.getElementById("kpiRevenue").textContent = d.revenue;
  document.getElementById("revTrend").textContent = d.revTrend;
  document.getElementById("kpiOrders").textContent = d.orders;
  document.getElementById("ordTrend").textContent = d.ordTrend;
  document.getElementById("kpiAov").textContent = d.aov;
  document.getElementById("aovTrend").textContent = d.aovTrend;
  document.getElementById("kpiConv").textContent = d.conv;
  document.getElementById("convTrend").textContent = d.convTrend;
  renderLineChart(period);
}

function exportCSV() {
  const rows = [
    ["ID Order", "Pelanggan", "Produk", "Tanggal", "Status", "Nominal"],
    ...transactions.map(t => [t.id, t.customer, t.product, t.date, t.status, t.amount])
  ];
  const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", "laporan-penjualan-ai-web-craft-3d.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

document.addEventListener("DOMContentLoaded", () => {
  initAmbient3D();
  init3DTilt();
  updateDashboard("7d");
  renderDonutChart();
  renderTransactions();

  document.querySelectorAll(".period-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".period-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateDashboard(btn.dataset.period);
    });
  });

  const titles = {
    overview: "Ringkasan Performa",
    sales: "Analisis Penjualan & Grafik",
    transactions: "Riwayat Transaksi"
  };

  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      const view = item.dataset.view;
      document.getElementById("pageTitle").textContent = titles[view];

      const chartsSec = document.getElementById("chartsSection");
      const transSec = document.getElementById("transactionsSection");

      if (view === "overview") {
        chartsSec.style.display = "grid";
        transSec.style.display = "block";
      } else if (view === "sales") {
        chartsSec.style.display = "grid";
        transSec.style.display = "none";
      } else if (view === "transactions") {
        chartsSec.style.display = "none";
        transSec.style.display = "block";
      }

      document.getElementById("sidebar").classList.remove("open");
      document.getElementById("sidebarOverlay").classList.remove("show");
    });
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    renderTransactions(e.target.value);
  });

  document.getElementById("exportBtn").addEventListener("click", exportCSV);

  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  document.getElementById("mobileToggle").addEventListener("click", () => {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  });
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  });
});
