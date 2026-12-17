/* =========================================================
   MARGARET HOME & DESIGNER - Interactividad del Dashboard
   ========================================================= */

(function () {
    const money = (n) => "RD$ " + Number(n || 0).toLocaleString("es-DO");

    /* ---------- Sidebar móvil & Toast ---------- */
    function initCommon() {
        const toggleBtn = document.getElementById("menuToggle");
        const sidebar = document.querySelector(".sidebar");
        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                sidebar.classList.toggle("open");
            });
            document.addEventListener("click", (e) => {
                if (sidebar.classList.contains("open") && !sidebar.contains(e.target)) {
                    sidebar.classList.remove("open");
                }
            });
        }

        document.querySelectorAll("[data-close-modal]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const modal = btn.closest(".modal-backdrop");
                if (modal) modal.classList.remove("open");
            });
        });

        document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
            backdrop.addEventListener("click", (e) => {
                if (e.target === backdrop) backdrop.classList.remove("open");
            });
        });
    }

    function showToast(msg) {
        let toast = document.getElementById("dashToast");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "dashToast";
            toast.className = "toast";
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.classList.add("show");
        clearTimeout(showToast.timer);
        showToast.timer = setTimeout(() => toast.classList.remove("show"), 3000);
    }

    function openModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.add("open");
    }

    function closeModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.remove("open");
    }

    /* ---------- Gráfico de barras reutilizable ---------- */
    function initChartSwitcher(dataSets) {
        const chartEl = document.getElementById("revenueChart");
        const monthsEl = document.getElementById("revenueMonths");
        const buttons = document.querySelectorAll("[data-period]");
        if (!chartEl || !monthsEl || !buttons.length) return;

        function render(period) {
            const set = dataSets[period];
            if (!set) return;
            const maxVal = Math.max(...set.values, 1);
            chartEl.innerHTML = set.values
                .map((val) => {
                    const pct = Math.max(18, Math.round((val / maxVal) * 100));
                    return `
                        <div class="bar-wrap" title="${money(val)}">
                            <span class="bar-val">${Math.round(val / 1000)}k</span>
                            <div class="bar" style="height: ${pct}%"></div>
                        </div>`;
                })
                .join("");
            monthsEl.innerHTML = set.labels.map((lbl) => `<span>${lbl}</span>`).join("");
        }

        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                buttons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                render(btn.dataset.period);
            });
        });

        render(buttons[0].dataset.period);
    }

    /* ---------- Resumen (dashboard.html) ---------- */
    function initResumen() {
        if (document.body.dataset.page !== "resumen") return;
        initChartSwitcher({
            s1: {
                labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
                values: [215000, 278000, 246000, 342000, 418000, 485250],
            },
            s2: {
                labels: ["Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
                values: [390000, 412000, 448000, 465000, 485250, 560000],
            },
        });
    }

    /* ---------- Pedidos (pedido.html) ---------- */
    function initPedidos() {
        if (document.body.dataset.page !== "pedidos") return;

        const searchInput = document.getElementById("orderSearch");
        const filterBtns = document.querySelectorAll("[data-status-filter]");
        const tbody = document.getElementById("ordersBody");
        let activeStatus = "all";

        function updateOrderKPIs() {
            const rows = Array.from(tbody.querySelectorAll("tr[data-status]"));
            const total = rows.length;
            let pending = 0;
            let delivered = 0;
            let sum = 0;

            rows.forEach((r) => {
                const st = r.dataset.status;
                const val = Number(r.dataset.total || 0);
                sum += val;
                if (st === "Pendiente" || st === "En preparación") pending++;
                if (st === "Entregado") delivered++;
            });

            const avg = total ? Math.round(sum / total) : 0;
            const rate = total ? Math.round((delivered / total) * 100) : 0;

            const kpiTotal = document.getElementById("kpiOrdersTotal");
            const kpiPending = document.getElementById("kpiOrdersPending");
            const kpiDelivered = document.getElementById("kpiOrdersDelivered");
            const kpiRate = document.getElementById("kpiOrdersRate");
            const kpiAvg = document.getElementById("kpiOrdersAvg");

            if (kpiTotal) kpiTotal.textContent = total;
            if (kpiPending) kpiPending.textContent = pending;
            if (kpiDelivered) kpiDelivered.textContent = delivered;
            if (kpiRate) kpiRate.textContent = `${rate}% tasa de entrega`;
            if (kpiAvg) kpiAvg.textContent = money(avg);
        }

        function filterOrders() {
            const query = (searchInput?.value || "").trim().toLowerCase();
            const rows = Array.from(tbody.querySelectorAll("tr[data-status]"));
            let visible = 0;

            rows.forEach((row) => {
                const text = row.textContent.toLowerCase();
                const statusMatch = activeStatus === "all" || row.dataset.status === activeStatus;
                const queryMatch = !query || text.includes(query);
                const show = statusMatch && queryMatch;
                row.style.display = show ? "" : "none";
                if (show) visible++;
            });

            const emptyRow = document.getElementById("ordersEmpty");
            if (emptyRow) emptyRow.style.display = visible === 0 ? "" : "none";
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeStatus = btn.dataset.statusFilter;
                filterOrders();
            });
        });

        searchInput?.addEventListener("input", filterOrders);

        tbody.addEventListener("change", (e) => {
            if (!e.target.classList.contains("status-select")) return;
            const row = e.target.closest("tr");
            const newStatus = e.target.value;
            row.dataset.status = newStatus;
            updateOrderKPIs();
            filterOrders();
            showToast(`Pedido ${row.dataset.id} actualizado a "${newStatus}"`);
        });

        tbody.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-view-order]");
            if (!btn) return;
            const row = btn.closest("tr");
            const total = Number(row.dataset.total || 0);
            const subtotal = Math.round(total / 1.18);
            const itbis = total - subtotal;

            document.getElementById("modalOrderTitle").textContent = `Detalle del Pedido ${row.dataset.id}`;
            document.getElementById("modalOrderBody").innerHTML = `
                <div class="order-summary-line"><span>Cliente:</span><strong>${row.dataset.client}</strong></div>
                <div class="order-summary-line"><span>Productos:</span><span>${row.dataset.items}</span></div>
                <div class="order-summary-line"><span>Destino:</span><span>${row.dataset.city}</span></div>
                <div class="order-summary-line"><span>Método de pago:</span><span>${row.dataset.payment}</span></div>
                <div class="order-summary-line"><span>Estado actual:</span><strong>${row.dataset.status}</strong></div>
                <div class="order-summary-line"><span>Subtotal:</span><span>${money(subtotal)}</span></div>
                <div class="order-summary-line"><span>ITBIS (18%):</span><span>${money(itbis)}</span></div>
                <div class="order-summary-line"><span>Total pagado:</span><span>${money(total)}</span></div>
            `;
            openModal("orderDetailModal");
        });

        updateOrderKPIs();
    }

    /* ---------- Productos (producto.html) ---------- */
    function initProductos() {
        if (document.body.dataset.page !== "productos") return;

        const searchInput = document.getElementById("productSearch");
        const catBtns = document.querySelectorAll("[data-cat-filter]");
        const tbody = document.getElementById("productsBody");
        const addForm = document.getElementById("addProductForm");
        let activeCat = "all";

        function stockBadge(stock) {
            if (stock <= 0) return '<span class="badge danger">Agotado</span>';
            if (stock <= 5) return '<span class="badge warning">Stock bajo</span>';
            return '<span class="badge success">Disponible</span>';
        }

        function updateProductKPIs() {
            const rows = Array.from(tbody.querySelectorAll("tr[data-cat]"));
            let totalUnits = 0;
            let totalValue = 0;
            let lowCount = 0;

            rows.forEach((r) => {
                const price = Number(r.dataset.price || 0);
                const stock = Number(r.dataset.stock || 0);
                totalUnits += stock;
                totalValue += price * stock;
                if (stock <= 5) lowCount++;
            });

            document.getElementById("kpiProdCount").textContent = rows.length;
            document.getElementById("kpiProdValue").textContent = money(totalValue);
            document.getElementById("kpiProdUnits").textContent = `${totalUnits} uds`;
            document.getElementById("kpiProdLow").textContent = lowCount;
        }

        function filterProducts() {
            const query = (searchInput?.value || "").trim().toLowerCase();
            const rows = Array.from(tbody.querySelectorAll("tr[data-cat]"));
            let visible = 0;

            rows.forEach((row) => {
                const text = row.textContent.toLowerCase();
                const catMatch = activeCat === "all" || row.dataset.cat === activeCat;
                const queryMatch = !query || text.includes(query);
                const show = catMatch && queryMatch;
                row.style.display = show ? "" : "none";
                if (show) visible++;
            });

            const emptyRow = document.getElementById("productsEmpty");
            if (emptyRow) emptyRow.style.display = visible === 0 ? "" : "none";
        }

        catBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                catBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeCat = btn.dataset.catFilter;
                filterProducts();
            });
        });

        searchInput?.addEventListener("input", filterProducts);

        document.getElementById("openAddProductBtn")?.addEventListener("click", () => {
            openModal("addProductModal");
        });

        addForm?.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("newProdName").value.trim();
            const sku = document.getElementById("newProdSku").value.trim() || "MH-NEW";
            const cat = document.getElementById("newProdCat").value;
            const price = Number(document.getElementById("newProdPrice").value || 0);
            const stock = Number(document.getElementById("newProdStock").value || 0);

            if (!name || price <= 0) return;

            const tr = document.createElement("tr");
            tr.dataset.cat = cat;
            tr.dataset.price = String(price);
            tr.dataset.stock = String(stock);
            tr.innerHTML = `
                <td><span class="sku-tag">${sku}</span></td>
                <td><div class="prod-cell"><span class="prod-thumb-placeholder">MH</span><strong>${name}</strong></div></td>
                <td>${cat}</td>
                <td>${money(price)}</td>
                <td>${stock} uds</td>
                <td>${stockBadge(stock)}</td>
            `;
            tbody.prepend(tr);
            updateProductKPIs();
            filterProducts();
            addForm.reset();
            closeModal("addProductModal");
            showToast(`Producto "${name}" agregado al inventario`);
        });

        updateProductKPIs();
    }

    /* ---------- Ventas (ventas.html) ---------- */
    function initVentas() {
        if (document.body.dataset.page !== "ventas") return;

        initChartSwitcher({
            s1: {
                labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
                values: [215000, 278000, 246000, 342000, 418000, 485250],
            },
            s2: {
                labels: ["Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
                values: [390000, 412000, 448000, 465000, 485250, 560000],
            },
        });

        const payFilter = document.getElementById("paymentFilter");
        const tbody = document.getElementById("salesBody");
        payFilter?.addEventListener("change", () => {
            const val = payFilter.value;
            tbody.querySelectorAll("tr[data-method]").forEach((row) => {
                row.style.display = val === "all" || row.dataset.method === val ? "" : "none";
            });
        });
    }

    /* ---------- Clientes (clientes.html) ---------- */
    function initClientes() {
        if (document.body.dataset.page !== "clientes") return;

        const searchInput = document.getElementById("clientSearch");
        const segBtns = document.querySelectorAll("[data-seg-filter]");
        const tbody = document.getElementById("clientsBody");
        const addForm = document.getElementById("addClientForm");
        let activeSeg = "all";

        function filterClients() {
            const query = (searchInput?.value || "").trim().toLowerCase();
            const rows = Array.from(tbody.querySelectorAll("tr[data-seg]"));
            let visible = 0;

            rows.forEach((row) => {
                const text = row.textContent.toLowerCase();
                const segMatch = activeSeg === "all" || row.dataset.seg === activeSeg;
                const queryMatch = !query || text.includes(query);
                const show = segMatch && queryMatch;
                row.style.display = show ? "" : "none";
                if (show) visible++;
            });

            const emptyRow = document.getElementById("clientsEmpty");
            if (emptyRow) emptyRow.style.display = visible === 0 ? "" : "none";
        }

        segBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                segBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeSeg = btn.dataset.segFilter;
                filterClients();
            });
        });

        searchInput?.addEventListener("input", filterClients);

        document.getElementById("openAddClientBtn")?.addEventListener("click", () => {
            openModal("addClientModal");
        });

        addForm?.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("newClientName").value.trim();
            const email = document.getElementById("newClientEmail").value.trim();
            const city = document.getElementById("newClientCity").value.trim();
            const seg = document.getElementById("newClientSeg").value;
            if (!name || !email) return;

            const initials = name
                .split(" ")
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase() || "")
                .join("");

            const badgeClass = seg === "VIP" ? "success" : seg === "Recurrente" ? "info" : "neutral";
            const tr = document.createElement("tr");
            tr.dataset.seg = seg;
            tr.innerHTML = `
                <td><span class="client-avatar">${initials}</span><strong>${name}</strong></td>
                <td>${email}</td>
                <td>${city || "Santiago"}</td>
                <td>0</td>
                <td>RD$ 0</td>
                <td><span class="badge ${badgeClass}">${seg}</span></td>
                <td>Hoy</td>
            `;
            tbody.prepend(tr);
            filterClients();
            addForm.reset();
            closeModal("addClientModal");
            showToast(`Cliente "${name}" registrado correctamente`);
        });
    }

    /* ---------- Envíos (envios.html) ---------- */
    function initEnvios() {
        if (document.body.dataset.page !== "envios") return;

        const searchInput = document.getElementById("shipSearch");
        const filterBtns = document.querySelectorAll("[data-ship-filter]");
        const tbody = document.getElementById("shipBody");
        let activeFilter = "all";

        function updateShipKPIs() {
            const rows = Array.from(tbody.querySelectorAll("tr[data-ship-status]"));
            let enCamino = 0;
            let entregados = 0;
            let incidencias = 0;

            rows.forEach((r) => {
                const st = r.dataset.shipStatus;
                if (st === "En ruta" || st === "Despachado") enCamino++;
                if (st === "Entregado") entregados++;
                if (st === "Reprogramado") incidencias++;
            });

            const kpiEnCamino = document.getElementById("kpiShipActive");
            const kpiIncidencias = document.getElementById("kpiShipIssues");
            if (kpiEnCamino) kpiEnCamino.textContent = enCamino;
            if (kpiIncidencias) kpiIncidencias.textContent = incidencias;
            const kpiRate = document.getElementById("kpiShipOtd");
            if (kpiRate && rows.length) {
                const otd = Math.round(((rows.length - incidencias) / rows.length) * 100);
                kpiRate.textContent = `${otd}%`;
            }
        }

        function filterShipments() {
            const query = (searchInput?.value || "").trim().toLowerCase();
            const rows = Array.from(tbody.querySelectorAll("tr[data-ship-status]"));
            let visible = 0;

            rows.forEach((row) => {
                const text = row.textContent.toLowerCase();
                const stMatch = activeFilter === "all" || row.dataset.shipStatus === activeFilter;
                const qMatch = !query || text.includes(query);
                const show = stMatch && qMatch;
                row.style.display = show ? "" : "none";
                if (show) visible++;
            });

            const emptyRow = document.getElementById("shipEmpty");
            if (emptyRow) emptyRow.style.display = visible === 0 ? "" : "none";
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeFilter = btn.dataset.shipFilter;
                filterShipments();
            });
        });

        searchInput?.addEventListener("input", filterShipments);

        tbody.addEventListener("change", (e) => {
            if (!e.target.classList.contains("status-select")) return;
            const row = e.target.closest("tr");
            row.dataset.shipStatus = e.target.value;
            updateShipKPIs();
            filterShipments();
            showToast(`Guía ${row.dataset.guide} actualizada a "${e.target.value}"`);
        });

        updateShipKPIs();
    }

    /* ---------- Reportes (reportes.html) ---------- */
    function initReportes() {
        if (document.body.dataset.page !== "reportes") return;

        const csvData = {
            ventas: [
                ["Mes", "Pedidos", "Ingresos_RD", "ITBIS_18_RD", "Margen_Neto_RD"],
                ["Enero", "32", "215000", "32797", "73530"],
                ["Febrero", "38", "278000", "42407", "95076"],
                ["Marzo", "35", "246000", "37525", "84132"],
                ["Abril", "44", "342000", "52169", "116964"],
                ["Mayo", "48", "418000", "63763", "142956"],
                ["Junio", "51", "485250", "74021", "165955"],
            ],
            inventario: [
                ["SKU", "Producto", "Categoria", "Precio_RD", "Stock", "Estado"],
                ["MH-001", "Sofa Milano Premium", "Sala", "72000", "14", "Disponible"],
                ["MH-002", "Mesa Oslo Extensible", "Comedor", "58000", "9", "Disponible"],
                ["MH-003", "Cama Venecia King", "Dormitorio", "81000", "4", "Stock bajo"],
                ["MH-004", "Espejo Art Deco", "Sala", "24500", "11", "Disponible"],
                ["MH-005", "Set Jarrones Nordicos", "Decoracion", "12800", "3", "Stock bajo"],
                ["MH-006", "Lampara Colgante Arco", "Comedor", "18200", "0", "Agotado"],
            ],
            clientes: [
                ["Cliente", "Ciudad", "Pedidos", "Total_RD", "Segmento"],
                ["Laura Mendez", "Santiago", "6", "168500", "VIP"],
                ["Carlos Perez", "Santo Domingo", "5", "149200", "VIP"],
                ["Ana Rodriguez", "Punta Cana", "4", "112400", "VIP"],
                ["Sofia Pena", "Santiago", "3", "81000", "Recurrente"],
            ],
            envios: [
                ["Guia", "Pedido", "Destino", "Tiempo_Est", "Estado"],
                ["ENV-9041", "#2048", "Santiago", "24h", "En ruta"],
                ["ENV-9040", "#2047", "Santo Domingo", "48h", "Despachado"],
                ["ENV-9039", "#2046", "Punta Cana", "72h", "En ruta"],
                ["ENV-9038", "#2045", "La Vega", "24h", "Entregado"],
            ],
        };

        document.querySelectorAll("[data-export]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.export;
                const rows = csvData[key];
                if (!rows) return;
                const csvContent = rows.map((r) => r.join(",")).join("\n");
                const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `margaret_home_${key}.csv`;
                a.click();
                URL.revokeObjectURL(url);
                showToast(`Reporte "${key}" descargado en CSV`);
            });
        });

        document.getElementById("printReportBtn")?.addEventListener("click", () => {
            window.print();
        });
    }

    /* ---------- Configuración (configuracion.html) ---------- */
    function initConfig() {
        if (document.body.dataset.page !== "config") return;

        const STORAGE_KEY = "margaret_dashboard_config";
        const tabBtns = document.querySelectorAll("[data-tab]");
        const tabPanels = document.querySelectorAll(".tab-panel");

        tabBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                tabBtns.forEach((b) => b.classList.remove("active"));
                tabPanels.forEach((p) => p.classList.remove("active"));
                btn.classList.add("active");
                document.getElementById(btn.dataset.tab)?.classList.add("active");
            });
        });

        const taxInput = document.getElementById("cfgTax");
        const kpiTax = document.getElementById("kpiCfgTax");

        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
            if (saved) {
                Object.keys(saved).forEach((id) => {
                    const el = document.getElementById(id);
                    if (!el) return;
                    if (el.type === "checkbox") el.checked = Boolean(saved[id]);
                    else el.value = saved[id];
                });
                if (kpiTax && taxInput) kpiTax.textContent = `${taxInput.value}%`;
            }
        } catch (e) {}

        document.getElementById("saveConfigBtn")?.addEventListener("click", () => {
            const payload = {};
            document.querySelectorAll("[data-cfg]").forEach((el) => {
                payload[el.id] = el.type === "checkbox" ? el.checked : el.value;
            });
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
            } catch (e) {}
            if (kpiTax && taxInput) kpiTax.textContent = `${taxInput.value}%`;
            showToast("Configuración guardada correctamente");
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initCommon();
        initResumen();
        initPedidos();
        initProductos();
        initVentas();
        initClientes();
        initEnvios();
        initReportes();
        initConfig();
    });
})();
