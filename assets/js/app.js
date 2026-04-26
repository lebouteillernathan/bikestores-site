const App = (() => {
    const state = {
        session: null,
        brands: [],
        categories: [],
        stores: [],
        products: [],
        stocks: [],
        employees: [],
        productViewMode: 'cards',
        productPage: 1,
        productPageSize: 12,
        stockSortBy: 'stock_id',
        stockSortDir: 'asc',
        stockPage: 1,
        stockPageSize: 10,
        stockFilterStore: '',
        stockFilterProduct: '',
        stockFilterQty: 'all'
    };

    const LOCAL_LOGIN_CREDENTIALS = [
        { email: 'johndoe@bikestore.com', password: 'KQ,wDqd9iGtt' },
        { email: 'davidcosta@bikestore.com', password: 'YDH&jXaDE3Jv' },
        { email: 'toddmartell@bikestore.com', password: 'qzFxrnH^dmh4' },
        { email: 'adelamarion@bikestore.com', password: 'gxv{4nKJvLUt' },
        { email: 'matthewpopp@bikestore.com', password: 'cbaiWMx8}dFq' },
        { email: 'davontemeyer@bikestore.com', password: 'FR;NuetQu9wE' },
        { email: 'shannahsummer@bikestore.com', password: 'TVv(cB4mBEiC' },
        { email: 'alanwallin@bikestore.com', password: 'kEyBdZVY@4Ac' },
        { email: 'joycehinze@bikestore.com', password: 'JMm2rRvd#Jup' },
        { email: 'donnaandrews@bikestore.com', password: 'KeMMyic;X9zp' },
        { email: 'andrewbest@bikestore.com', password: 'XRTNP(mGTKF7' },
        { email: 'joelogle@bikestore.com', password: '4eXVWEB%akcb' },
        { email: 'josephquitz@bikestore.com', password: 'mFLjH6fPaU^E' },
        { email: 'sammaraz@bikestore.com', password: 'p8vxkB[ryDtK' },
        { email: 'lilihurt@bikestore.com', password: 'trtVgf9R{Cvw' },
        { email: 'michaelstone@bikestore.com', password: 'NWJs2wnmnm%V' },
        { email: 'krystelwolf@bikestore.com', password: 'LvUiR>kk2dWD' },
        { email: 'nevaguttman@bikestore.com', password: '@o8cmHRyeECm' },
        { email: 'jeremieroth@bikestore.com', password: 'Hvi>wshhGa2c' }
    ];

    const LOCAL_EMPLOYEES = [
        { employee_id: 1, store_id: 1, employee_name: 'John Doe', employee_email: 'johndoe@bikestore.com', employee_role: 'employee' },
        { employee_id: 2, store_id: 1, employee_name: 'David Costa', employee_email: 'davidcosta@bikestore.com', employee_role: 'employee' },
        { employee_id: 3, store_id: 1, employee_name: 'Todd Martell', employee_email: 'toddmartell@bikestore.com', employee_role: 'employee' },
        { employee_id: 4, store_id: 1, employee_name: 'Adela Marion', employee_email: 'adelamarion@bikestore.com', employee_role: 'employee' },
        { employee_id: 5, store_id: 1, employee_name: 'Matthew Popp', employee_email: 'matthewpopp@bikestore.com', employee_role: 'employee' },
        { employee_id: 6, store_id: 1, employee_name: 'Davonte Meyer', employee_email: 'davontemeyer@bikestore.com', employee_role: 'chief' },
        { employee_id: 7, store_id: 1, employee_name: 'Shannah Summer', employee_email: 'shannahsummer@bikestore.com', employee_role: 'it' },
        { employee_id: 8, store_id: 2, employee_name: 'Alan Wallin', employee_email: 'alanwallin@bikestore.com', employee_role: 'employee' },
        { employee_id: 9, store_id: 2, employee_name: 'Joyce Hinze', employee_email: 'joycehinze@bikestore.com', employee_role: 'employee' },
        { employee_id: 10, store_id: 2, employee_name: 'Donna Andrews', employee_email: 'donnaandrews@bikestore.com', employee_role: 'employee' },
        { employee_id: 11, store_id: 2, employee_name: 'Andrew Best', employee_email: 'andrewbest@bikestore.com', employee_role: 'employee' },
        { employee_id: 12, store_id: 2, employee_name: 'Joel Ogle', employee_email: 'joelogle@bikestore.com', employee_role: 'employee' },
        { employee_id: 13, store_id: 2, employee_name: 'Joseph Quitz', employee_email: 'josephquitz@bikestore.com', employee_role: 'chief' },
        { employee_id: 14, store_id: 3, employee_name: 'Sam maraz', employee_email: 'sammaraz@bikestore.com', employee_role: 'employee' },
        { employee_id: 15, store_id: 3, employee_name: 'Lili Hirt', employee_email: 'lilihurt@bikestore.com', employee_role: 'employee' },
        { employee_id: 16, store_id: 3, employee_name: 'Michael Stone', employee_email: 'michaelstone@bikestore.com', employee_role: 'employee' },
        { employee_id: 17, store_id: 3, employee_name: 'Krystel Wolf', employee_email: 'krystelwolf@bikestore.com', employee_role: 'employee' },
        { employee_id: 18, store_id: 3, employee_name: 'Neva Guttman', employee_email: 'nevaguttman@bikestore.com', employee_role: 'employee' },
        { employee_id: 19, store_id: 3, employee_name: 'Jeremie Roth', employee_email: 'jeremieroth@bikestore.com', employee_role: 'chief' }
    ];

    const LOCAL_CATEGORIES = [
        { category_id: 1, category_name: 'Children Bicycles' },
        { category_id: 2, category_name: 'Comfort Bicycles' },
        { category_id: 3, category_name: 'Cruisers Bicycles' },
        { category_id: 4, category_name: 'Cyclocross Bicycles' },
        { category_id: 5, category_name: 'Electric Bikes' },
        { category_id: 6, category_name: 'Mountain Bikes' },
        { category_id: 7, category_name: 'Road Bikes' }
    ];

    const LOCAL_BRANDS = [
        { brand_id: 1, brand_name: 'Electra' },
        { brand_id: 2, brand_name: 'Haro' },
        { brand_id: 3, brand_name: 'Heller' },
        { brand_id: 4, brand_name: 'Pure Cycles' },
        { brand_id: 5, brand_name: 'Ritchey' },
        { brand_id: 6, brand_name: 'Strider' },
        { brand_id: 7, brand_name: 'Sun Bicycles' },
        { brand_id: 8, brand_name: 'Surly' },
        { brand_id: 9, brand_name: 'Trek' }
    ];

    const LOCAL_STORES = [
        { store_id: 1, store_name: 'Santa Cruz Bikes', email: 'santacruz@bikes.shop', city: 'Santa Cruz', state: 'CA' },
        { store_id: 2, store_name: 'Baldwin Bikes', email: 'baldwin@bikes.shop', city: 'Baldwin', state: 'NY' },
        { store_id: 3, store_name: 'Rowlett Bikes', email: 'rowlett@bikes.shop', city: 'Rowlett', state: 'TX' }
    ];

    const LOCAL_PRODUCTS = [
        { product_id: 1, product_name: 'Trek 820 - 2016', brand_id: 9, category_id: 6, model_year: 2016, list_price: 379.99, brand_name: 'Trek', category_name: 'Mountain Bikes' },
        { product_id: 2, product_name: 'Ritchey Timberwolf Frameset - 2016', brand_id: 5, category_id: 6, model_year: 2016, list_price: 749.99, brand_name: 'Ritchey', category_name: 'Mountain Bikes' },
        { product_id: 3, product_name: 'Surly Wednesday Frameset - 2016', brand_id: 8, category_id: 6, model_year: 2016, list_price: 999.99, brand_name: 'Surly', category_name: 'Mountain Bikes' },
        { product_id: 4, product_name: 'Electra Townie Original 21D - 2016', brand_id: 1, category_id: 3, model_year: 2016, list_price: 549.99, brand_name: 'Electra', category_name: 'Cruisers Bicycles' },
        { product_id: 5, product_name: 'Surly Straggler - 2016', brand_id: 8, category_id: 4, model_year: 2016, list_price: 1549.00, brand_name: 'Surly', category_name: 'Cyclocross Bicycles' },
        { product_id: 6, product_name: 'Trek Conduit+ - 2016', brand_id: 9, category_id: 5, model_year: 2016, list_price: 2999.99, brand_name: 'Trek', category_name: 'Electric Bikes' },
        { product_id: 7, product_name: 'Trek Emonda S 4 - 2017', brand_id: 9, category_id: 7, model_year: 2017, list_price: 1499.99, brand_name: 'Trek', category_name: 'Road Bikes' },
        { product_id: 8, product_name: 'Trek Precaliber 16 Boys - 2017', brand_id: 9, category_id: 1, model_year: 2017, list_price: 209.99, brand_name: 'Trek', category_name: 'Children Bicycles' }
    ];

    const LOCAL_STOCKS = [
        { stock_id: 1, store_id: 1, product_id: 1, quantity: 27, store_name: 'Santa Cruz Bikes', product_name: 'Trek 820 - 2016' },
        { stock_id: 2, store_id: 1, product_id: 4, quantity: 9, store_name: 'Santa Cruz Bikes', product_name: 'Electra Townie Original 21D - 2016' },
        { stock_id: 3, store_id: 1, product_id: 7, quantity: 6, store_name: 'Santa Cruz Bikes', product_name: 'Trek Emonda S 4 - 2017' },
        { stock_id: 4, store_id: 2, product_id: 2, quantity: 14, store_name: 'Baldwin Bikes', product_name: 'Ritchey Timberwolf Frameset - 2016' },
        { stock_id: 5, store_id: 2, product_id: 5, quantity: 5, store_name: 'Baldwin Bikes', product_name: 'Surly Straggler - 2016' },
        { stock_id: 6, store_id: 2, product_id: 8, quantity: 11, store_name: 'Baldwin Bikes', product_name: 'Trek Precaliber 16 Boys - 2017' },
        { stock_id: 7, store_id: 3, product_id: 3, quantity: 19, store_name: 'Rowlett Bikes', product_name: 'Surly Wednesday Frameset - 2016' },
        { stock_id: 8, store_id: 3, product_id: 6, quantity: 4, store_name: 'Rowlett Bikes', product_name: 'Trek Conduit+ - 2016' }
    ];

    const qs = (selector) => document.querySelector(selector);

    const showAlert = (type, message) => {
        qs('#alertBox').innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${message}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
    };

    const clearAlert = () => {
        qs('#alertBox').innerHTML = '';
    };

    const saveSession = () => {
        localStorage.setItem(window.APP_CONFIG.STORAGE_KEY, JSON.stringify(state.session));
    };

    const loadSession = () => {
        const raw = localStorage.getItem(window.APP_CONFIG.STORAGE_KEY);
        state.session = raw ? JSON.parse(raw) : null;
    };

    const logout = () => {
        state.session = null;
        localStorage.removeItem(window.APP_CONFIG.STORAGE_KEY);
        toggleAuthUI();
        refreshHeroStatsPublic().catch(() => {
            updateHeroStats();
        });
    };

    const isEmployee = () => state.session?.role === 'employee';
    const isChief = () => state.session?.role === 'chief';
    const isIT = () => state.session?.role === 'it';
    const canManageEmployees = () => isChief() || isIT();

    const buildLocalSession = (email, password) => {
        const normalizedEmail = String(email || '').trim().toLowerCase();
        const credential = LOCAL_LOGIN_CREDENTIALS.find((item) => item.email === normalizedEmail && item.password === String(password || ''));

        if (!credential) {
            return null;
        }

        const employee = LOCAL_EMPLOYEES.find((item) => item.employee_email.toLowerCase() === normalizedEmail);

        if (!employee) {
            return null;
        }

        return {
            employee_id: employee.employee_id,
            email: employee.employee_email,
            name: employee.employee_name,
            role: employee.employee_role,
            store_id: employee.store_id
        };
    };

    const fetchListOrFallback = async (resource, fallbackData) => {
        try {
            const data = await ApiClient.list(resource);
            return Array.isArray(data) ? data : [...fallbackData];
        } catch (error) {
            return [...fallbackData];
        }
    };

    const renderTable = (containerId, headers, rowsHtml) => {
        qs(containerId).innerHTML = `
            <div class="table-wrap">
                <table class="table table-sm table-striped mb-0 align-middle">
                    <thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                    <tbody>${rowsHtml || '<tr><td colspan="99" class="text-center py-3">No data</td></tr>'}</tbody>
                </table>
            </div>
        `;
    };

    const toggleAuthUI = () => {
        const loggedIn = Boolean(state.session);
        qs('#loginSection').classList.toggle('d-none', loggedIn);
        qs('#appSection').classList.toggle('d-none', !loggedIn);
        qs('#sessionBox').classList.toggle('d-none', !loggedIn);

        if (!loggedIn) return;

        qs('#sessionName').textContent = state.session.name;
        qs('#sessionRole').textContent = state.session.role;
        qs('#sessionStore').textContent = state.session.store_id ?? '-';
        qs('[data-role-view="employees"]').classList.toggle('d-none', !canManageEmployees());
    };

    const applyRoleLocks = () => {
        const saveStoreButton = qs('#storeForm button[type="submit"]');
        const storeLockHint = qs('#storeFormLockHint');

        if (saveStoreButton) {
            saveStoreButton.disabled = false;
            saveStoreButton.removeAttribute('title');
        }

        if (storeLockHint) {
            storeLockHint.textContent = '';
            storeLockHint.classList.add('d-none');
        }
    };

    const fillSelect = (selector, list, valueKey, labelKey, placeholder = 'Select') => {
        const select = qs(selector);
        if (!select) return;
        const safeList = Array.isArray(list) ? list : [];
        select.innerHTML = `<option value="">${placeholder}</option>` + safeList.map((item) => `<option value="${item[valueKey]}">${item[labelKey]}</option>`).join('');
    };

    const updateStockProductSelect = () => {
        const searchInput = qs('#stockProductSearch');
        const productSelect = qs('#stockForm select[name="product_id"]');
        if (!productSelect) return;

        const query = (searchInput?.value || '').trim().toLowerCase();
        const selectedValue = productSelect.value;

        const filteredProducts = state.products.filter((p) => {
            if (query === '') return true;

            const name = String(p.product_name ?? '').toLowerCase();
            const brand = String(p.brand_name ?? '').toLowerCase();
            const category = String(p.category_name ?? '').toLowerCase();
            const id = String(p.product_id ?? '');

            return name.includes(query) || brand.includes(query) || category.includes(query) || id.includes(query);
        });

        fillSelect('#stockForm select[name="product_id"]', filteredProducts, 'product_id', 'product_name', 'Product');

        if (selectedValue && filteredProducts.some((p) => String(p.product_id) === String(selectedValue))) {
            productSelect.value = selectedValue;
        }
    };

    const resetForm = (selector) => {
        const form = qs(selector);
        form.reset();
        const hidden = form.querySelector('input[type="hidden"]');
        if (hidden) hidden.value = '';
    };

    const getFormData = (selector) => {
        const form = qs(selector);
        const fd = new FormData(form);
        return Object.fromEntries(fd.entries());
    };

    const normalizeOptional = (obj, keys) => {
        keys.forEach((key) => {
            if (obj[key] !== undefined && String(obj[key]).trim() === '') {
                obj[key] = null;
            }
        });
        return obj;
    };

    const refreshReferences = async () => {
        [state.brands, state.categories, state.stores] = await Promise.all([
            fetchListOrFallback('brands', LOCAL_BRANDS),
            fetchListOrFallback('categories', LOCAL_CATEGORIES),
            fetchListOrFallback('stores', LOCAL_STORES)
        ]);

        state.brands = Array.isArray(state.brands) ? state.brands : [];
        state.categories = Array.isArray(state.categories) ? state.categories : [];
        state.stores = Array.isArray(state.stores) ? state.stores : [];

        fillSelect('#filterBrand', state.brands, 'brand_id', 'brand_name', 'All brands');
        fillSelect('#filterCategory', state.categories, 'category_id', 'category_name', 'All categories');

        fillSelect('#productForm select[name="brand_id"]', state.brands, 'brand_id', 'brand_name', 'Brand');
        fillSelect('#productForm select[name="category_id"]', state.categories, 'category_id', 'category_name', 'Category');

        const storesForCurrentUser = isIT() ? state.stores : state.stores.filter((s) => s.store_id === state.session.store_id);
        fillSelect('#stockForm select[name="store_id"]', storesForCurrentUser, 'store_id', 'store_name', 'Store');
        fillSelect('#employeeForm select[name="store_id"]', storesForCurrentUser, 'store_id', 'store_name', 'Store');

        const roleSelect = qs('#employeeForm select[name="employee_role"]');
        if (roleSelect) {
            const roleOptions = isIT() ? ['employee', 'chief'] : ['employee'];
            roleSelect.innerHTML = roleOptions.map((r) => `<option value="${r}">${r}</option>`).join('');
        }

        updateStockProductSelect();
    };

    const renderProducts = () => {
        const b = qs('#filterBrand').value;
        const c = qs('#filterCategory').value;
        const y = qs('#filterYear').value;
        const min = qs('#filterMin').value;
        const max = qs('#filterMax').value;
        const sortBy = qs('#sortProductBy')?.value || 'product_id';
        const sortDir = qs('#sortProductDir')?.value || 'asc';

        const filtered = state.products.filter((p) => {
            if (b && String(p.brand_id) !== b) return false;
            if (c && String(p.category_id) !== c) return false;
            if (y && String(p.model_year) !== y) return false;
            if (min && Number(p.list_price) < Number(min)) return false;
            if (max && Number(p.list_price) > Number(max)) return false;
            return true;
        });

        const sortedProducts = [...filtered].sort((a, b) => {
            const numericFields = new Set(['product_id', 'model_year', 'list_price']);

            if (numericFields.has(sortBy)) {
                const aValue = Number(a[sortBy] ?? 0);
                const bValue = Number(b[sortBy] ?? 0);
                const result = aValue - bValue;
                return sortDir === 'asc' ? result : -result;
            }

            const aValue = String(a[sortBy] ?? '').toLowerCase();
            const bValue = String(b[sortBy] ?? '').toLowerCase();
            const result = aValue.localeCompare(bValue);
            return sortDir === 'asc' ? result : -result;
        });

        const visibleStocks = isIT()
            ? state.stocks
            : state.stocks.filter((s) => Number(s.store_id) === Number(state.session?.store_id));

        const stockByProduct = visibleStocks.reduce((acc, stock) => {
            const productId = Number(stock.product_id);
            const qty = Number(stock.quantity ?? 0);
            if (!Number.isNaN(productId)) acc[productId] = (acc[productId] ?? 0) + qty;
            return acc;
        }, {});

        const getStockMeta = (productId) => {
            const qty = stockByProduct[Number(productId)] ?? 0;
            if (qty <= 0) return { label: 'Out of stock', badge: 'text-bg-danger', value: qty };
            if (qty < 10) return { label: `Low stock: ${qty}`, badge: 'text-bg-warning', value: qty };
            return { label: `In stock: ${qty}`, badge: 'text-bg-success', value: qty };
        };

        const priceFormatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        });

        const totalItems = sortedProducts.length;
        const totalPages = Math.max(1, Math.ceil(totalItems / state.productPageSize));
        state.productPage = Math.min(Math.max(1, state.productPage), totalPages);

        const pageStartIndex = (state.productPage - 1) * state.productPageSize;
        const paginated = sortedProducts.slice(pageStartIndex, pageStartIndex + state.productPageSize);

        const renderPagination = () => {
            if (totalPages <= 1) {
                return '';
            }

            const pages = [];
            const maxButtons = 7;
            let start = Math.max(1, state.productPage - 3);
            let end = Math.min(totalPages, start + maxButtons - 1);

            if (end - start + 1 < maxButtons) {
                start = Math.max(1, end - maxButtons + 1);
            }

            for (let page = start; page <= end; page += 1) {
                pages.push(`
                    <button
                        type="button"
                        class="btn btn-sm ${page === state.productPage ? 'btn-success' : 'btn-outline-secondary'}"
                        data-act="product-page"
                        data-page="${page}"
                    >${page}</button>
                `);
            }

            const from = totalItems === 0 ? 0 : pageStartIndex + 1;
            const to = Math.min(pageStartIndex + state.productPageSize, totalItems);

            return `
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3">
                    <small class="text-secondary">Showing ${from}-${to} of ${totalItems} products</small>
                    <div class="btn-group" role="group" aria-label="Product pagination">
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-act="product-page" data-page="${state.productPage - 1}" ${state.productPage <= 1 ? 'disabled' : ''}>Prev</button>
                        ${pages.join('')}
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-act="product-page" data-page="${state.productPage + 1}" ${state.productPage >= totalPages ? 'disabled' : ''}>Next</button>
                    </div>
                </div>
            `;
        };

        if (state.productViewMode === 'table') {
            const rows = paginated.map((p) => {
                const stock = getStockMeta(p.product_id);
                return `
                <tr>
                    <td><strong>${p.product_id}</strong></td>
                    <td>${p.product_name}</td>
                    <td><span class="badge text-bg-info">${p.brand_name}</span></td>
                    <td><span class="badge text-bg-success">${p.category_name}</span></td>
                    <td>${p.model_year}</td>
                    <td><strong>${priceFormatter.format(p.list_price)}</strong></td>
                    <td><span class="badge ${stock.badge}">${stock.label}</span></td>
                    <td>
                        <button class="btn btn-outline-primary btn-sm" data-act="edit-product" data-id="${p.product_id}"><i class="fas fa-edit"></i> Edit</button>
                        <button class="btn btn-outline-danger btn-sm" data-act="delete-product" data-id="${p.product_id}"><i class="fas fa-trash"></i> Delete</button>
                    </td>
                </tr>
            `;
            }).join('');

            renderTable('#productsTable', ['ID', 'Name', 'Brand', 'Category', 'Year', 'Price', 'Stock', 'Actions'], rows);
            qs('#productsTable').insertAdjacentHTML('beforeend', renderPagination());
            return;
        }

        const cards = paginated.map((p, index) => {
            const catName = String(p.category_name || '').toLowerCase();
            let imageFile = 'road-bike.jpg';

            if (catName.includes('children') || catName.includes('kids')) imageFile = 'children-bicycle.jpg';
            else if (catName.includes('comfort')) imageFile = 'comfort-bicycle.jpg';
            else if (catName.includes('cruiser')) imageFile = 'cruiser-bicycle.jpg';
            else if (catName.includes('cyclocross')) imageFile = 'cyclocross.jpg';
            else if (catName.includes('electric')) imageFile = 'electric-bike.jpg';
            else if (catName.includes('mountain')) imageFile = 'moutain-bike.jpg';
            else if (catName.includes('road')) imageFile = 'road-bike.jpg';

            const imageUrl = `./assets/img/categories/${imageFile}`;
            const priceDisplay = priceFormatter.format(p.list_price);
            const stock = getStockMeta(p.product_id);

            return `
            <article class="product-card" style="--stagger:${index};">
                <div class="product-image">
                    <img src="${imageUrl}" alt="${p.product_name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                    <div class="product-image-fallback d-none"><i class="fas fa-bicycle"></i></div>
                </div>
                <div class="product-content">
                    <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                        <h4 class="product-name m-0">${p.product_name}</h4>
                        <span class="badge text-bg-dark">#${p.product_id}</span>
                    </div>
                    <div class="product-meta mb-2">
                        <span class="badge text-bg-info me-1">${p.brand_name}</span>
                        <span class="badge text-bg-success">${p.category_name}</span>
                    </div>
                    <p class="product-year mb-2"><i class="fas fa-calendar-alt"></i> Model year: <strong>${p.model_year}</strong></p>
                    <p class="mb-2"><span class="badge ${stock.badge} product-stock-badge">${stock.label}</span></p>
                    <p class="product-price mb-3">${priceDisplay}</p>
                    <div class="product-actions">
                        <button class="btn btn-outline-primary btn-sm" data-act="edit-product" data-id="${p.product_id}"><i class="fas fa-edit"></i> Edit</button>
                        <button class="btn btn-outline-danger btn-sm" data-act="delete-product" data-id="${p.product_id}"><i class="fas fa-trash"></i> Delete</button>
                    </div>
                </div>
            </article>
        `;
        }).join('');

        qs('#productsTable').innerHTML = cards
            ? `<div class="product-grid">${cards}</div>${renderPagination()}`
            : '<div class="card"><div class="card-body text-center text-secondary py-4">No products found for current filters.</div></div>';

        qs('#productsTable .product-grid')?.querySelectorAll('.product-image img').forEach((img) => {
            img.addEventListener('error', () => {
                const fallback = img.nextElementSibling;
                img.style.display = 'none';
                if (fallback) {
                    fallback.classList.remove('d-none');
                    fallback.style.display = 'flex';
                }
            });
        });
    };

    const renderBrands = () => {
        const brandLogos = {
            'Trek': '🏆', 'Giant': '⭐', 'Specialized': '🎯', 'Cannondale': '🚀', 'Kona': '🌋',
            'Scott': '🛡️', 'Merida': '💎', 'Haro': '🔥', 'Salsa': '🌶️', 'Surly': '🌊'
        };

        const logoPalette = ['🚴', '🚵', '🛞', '⚙️', '🧭', '🪄', '🏁', '🎖️', '🌟', '🦾', '🛰️', '🧱', '🌀', '🦅', '🐆'];
        const usedLogos = new Set(Object.values(brandLogos));

        const getBrandLogo = (brand, index) => {
            if (brandLogos[brand.brand_name]) {
                return brandLogos[brand.brand_name];
            }

            const availableLogo = logoPalette.find((emoji) => !usedLogos.has(emoji));
            const selectedLogo = availableLogo || logoPalette[index % logoPalette.length];

            usedLogos.add(selectedLogo);
            brandLogos[brand.brand_name] = selectedLogo;

            return selectedLogo;
        };

        const rows = state.brands.map((b) => {
            const logo = getBrandLogo(b, b.brand_id ?? 0);
            return `
            <tr>
                <td><strong>${b.brand_id}</strong></td>
                <td><span style="font-size: 1.5em; margin-right: 0.5em;">${logo}</span> <strong>${b.brand_name}</strong></td>
                <td>
                    <button class="btn btn-outline-primary btn-sm" data-act="edit-brand" data-id="${b.brand_id}"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-outline-danger btn-sm" data-act="delete-brand" data-id="${b.brand_id}"><i class="fas fa-trash"></i> Delete</button>
                </td>
            </tr>
        `}).join('');
        renderTable('#brandsTable', ['ID', 'Name', 'Actions'], rows);
    };

    const renderCategories = () => {
        const categoryIcons = {
            'Cruisers Bikes': '🏖️', 'Cyclocross Bikes': '🏁', 'Electric Bikes': '⚡', 
            'Mountain Bikes': '⛰️', 'Road Bikes': '🏍️', 'BMX': '🛹', 'Kids Bikes': '👶',
            'Touring Bikes': '🏕️', 'Hybrid Bikes': '🔄'
        };
        const rows = state.categories.map((c) => {
            const icon = categoryIcons[c.category_name] || '🚲';
            const colors = ['info', 'success', 'warning', 'danger', 'primary'];
            const color = colors[c.category_id % colors.length];
            return `
            <tr>
                <td><strong>${c.category_id}</strong></td>
                <td><span class="badge text-bg-${color}" style="font-size: 1.1em; padding: 0.6em;">${icon} ${c.category_name}</span></td>
                <td>
                    <button class="btn btn-outline-primary btn-sm" data-act="edit-category" data-id="${c.category_id}"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-outline-danger btn-sm" data-act="delete-category" data-id="${c.category_id}"><i class="fas fa-trash"></i> Delete</button>
                </td>
            </tr>
        `}).join('');
        renderTable('#categoriesTable', ['ID', 'Name', 'Actions'], rows);
    };

    const renderStores = () => {
        const stores = isIT() ? state.stores : state.stores.filter((s) => s.store_id === state.session.store_id);
        const storeEmojis = ['🏪', '🏬', '🏢', '🏛️', '🏭'];
        const rows = stores.map((s) => {
            const emoji = storeEmojis[s.store_id % storeEmojis.length];
            return `
            <tr>
                <td><strong>${s.store_id}</strong></td>
                <td><span style="font-size: 1.3em; margin-right: 0.5em;">${emoji}</span> <strong>${s.store_name}</strong></td>
                <td><i class="fas fa-envelope"></i> ${s.email ?? '<em>N/A</em>'}</td>
                <td><i class="fas fa-city"></i> ${s.city ?? '-'}</td>
                <td><i class="fas fa-map"></i> ${s.state ?? '-'}</td>
                <td>
                    <button class="btn btn-outline-primary btn-sm" data-act="edit-store" data-id="${s.store_id}"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-outline-danger btn-sm" data-act="delete-store" data-id="${s.store_id}"><i class="fas fa-trash"></i> Delete</button>
                </td>
            </tr>
        `}).join('');
        renderTable('#storesTable', ['ID', 'Store', 'Email', 'City', 'State', 'Actions'], rows);
    };

    const renderStocks = () => {
        const stocks = isIT() ? state.stocks : state.stocks.filter((s) => s.store_id === state.session.store_id);

        const filteredStocks = stocks.filter((s) => {
            if (state.stockFilterStore && String(s.store_id) !== state.stockFilterStore) {
                return false;
            }

            if (state.stockFilterProduct) {
                const query = state.stockFilterProduct.toLowerCase();
                const productName = String(s.product_name ?? '').toLowerCase();
                const stockId = String(s.stock_id ?? '');

                if (!productName.includes(query) && !stockId.includes(query)) {
                    return false;
                }
            }

            const qty = Number(s.quantity ?? 0);
            if (state.stockFilterQty === 'out' && qty !== 0) return false;
            if (state.stockFilterQty === 'low' && !(qty > 0 && qty < 10)) return false;
            if (state.stockFilterQty === 'in' && qty < 10) return false;

            return true;
        });

        const sortedStocks = [...filteredStocks].sort((a, b) => {
            const key = state.stockSortBy;

            if (key === 'quantity' || key === 'stock_id') {
                const aValue = Number(a[key] ?? 0);
                const bValue = Number(b[key] ?? 0);
                const result = aValue - bValue;
                return state.stockSortDir === 'asc' ? result : -result;
            }

            const aValue = String(a[key] ?? '').toLowerCase();
            const bValue = String(b[key] ?? '').toLowerCase();
            const result = aValue.localeCompare(bValue);
            return state.stockSortDir === 'asc' ? result : -result;
        });

        const totalItems = sortedStocks.length;
        const totalPages = Math.max(1, Math.ceil(totalItems / state.stockPageSize));
        state.stockPage = Math.min(Math.max(1, state.stockPage), totalPages);

        const pageStartIndex = (state.stockPage - 1) * state.stockPageSize;
        const paginatedStocks = sortedStocks.slice(pageStartIndex, pageStartIndex + state.stockPageSize);

        const controlsHtml = `
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <label class="small text-secondary" for="stocksFilterStore">Store</label>
                    <select id="stocksFilterStore" class="form-select form-select-sm w-auto" data-act="stock-filter-store">
                        <option value="">All stores</option>
                        ${[...new Map(stocks.map((s) => [String(s.store_id), s.store_name])).entries()]
                            .map(([storeId, storeName]) => `<option value="${storeId}" ${state.stockFilterStore === storeId ? 'selected' : ''}>${storeName ?? `Store ${storeId}`}</option>`)
                            .join('')}
                    </select>
                    <input
                        id="stocksFilterProduct"
                        class="form-control form-control-sm w-auto"
                        type="text"
                        placeholder="Filter product..."
                        value="${state.stockFilterProduct}"
                        data-act="stock-filter-product"
                    >
                    <select id="stocksFilterQty" class="form-select form-select-sm w-auto" data-act="stock-filter-qty">
                        <option value="all" ${state.stockFilterQty === 'all' ? 'selected' : ''}>All qty</option>
                        <option value="out" ${state.stockFilterQty === 'out' ? 'selected' : ''}>Out of stock</option>
                        <option value="low" ${state.stockFilterQty === 'low' ? 'selected' : ''}>Low stock</option>
                        <option value="in" ${state.stockFilterQty === 'in' ? 'selected' : ''}>In stock</option>
                    </select>
                    <label class="small text-secondary" for="stocksSortBy">Sort by</label>
                    <select id="stocksSortBy" class="form-select form-select-sm w-auto" data-act="stock-sort-by">
                        <option value="stock_id" ${state.stockSortBy === 'stock_id' ? 'selected' : ''}>ID</option>
                        <option value="store_name" ${state.stockSortBy === 'store_name' ? 'selected' : ''}>Store</option>
                        <option value="product_name" ${state.stockSortBy === 'product_name' ? 'selected' : ''}>Product</option>
                        <option value="quantity" ${state.stockSortBy === 'quantity' ? 'selected' : ''}>Quantity</option>
                    </select>
                    <select id="stocksSortDir" class="form-select form-select-sm w-auto" data-act="stock-sort-dir">
                        <option value="asc" ${state.stockSortDir === 'asc' ? 'selected' : ''}>Asc</option>
                        <option value="desc" ${state.stockSortDir === 'desc' ? 'selected' : ''}>Desc</option>
                    </select>
                </div>
                <small class="text-secondary">Showing ${totalItems === 0 ? 0 : pageStartIndex + 1}-${Math.min(pageStartIndex + state.stockPageSize, totalItems)} of ${totalItems} stocks</small>
            </div>
        `;

        const renderPagination = () => {
            if (totalPages <= 1) {
                return '';
            }

            const pages = [];
            const maxButtons = 7;
            let start = Math.max(1, state.stockPage - 3);
            let end = Math.min(totalPages, start + maxButtons - 1);

            if (end - start + 1 < maxButtons) {
                start = Math.max(1, end - maxButtons + 1);
            }

            for (let page = start; page <= end; page += 1) {
                pages.push(`
                    <button
                        type="button"
                        class="btn btn-sm ${page === state.stockPage ? 'btn-secondary' : 'btn-outline-secondary'}"
                        data-act="stock-page"
                        data-page="${page}"
                    >${page}</button>
                `);
            }

            return `
                <div class="d-flex justify-content-end mt-3">
                    <div class="btn-group" role="group" aria-label="Stocks pagination">
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-act="stock-page" data-page="${state.stockPage - 1}" ${state.stockPage <= 1 ? 'disabled' : ''}>Prev</button>
                        ${pages.join('')}
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-act="stock-page" data-page="${state.stockPage + 1}" ${state.stockPage >= totalPages ? 'disabled' : ''}>Next</button>
                    </div>
                </div>
            `;
        };

        const rows = paginatedStocks.map((s) => {
            const qty = parseInt(s.quantity ?? 0);
            let qtyBadge = 'success';
            if (qty === 0) qtyBadge = 'danger';
            else if (qty < 10) qtyBadge = 'warning';
            const qtyIcon = qty === 0 ? '🚨' : qty < 10 ? '⚠️' : '✅';
            return `
            <tr>
                <td><strong>${s.stock_id}</strong></td>
                <td><strong>${s.store_name ?? '-'}</strong></td>
                <td>${s.product_name ?? '<em>Unknown</em>'}</td>
                <td><span class="badge text-bg-${qtyBadge}" style="font-size: 1em;">${qtyIcon} ${qty}</span></td>
                <td>
                    <button class="btn btn-outline-primary btn-sm" data-act="edit-stock" data-id="${s.stock_id}"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-outline-danger btn-sm" data-act="delete-stock" data-id="${s.stock_id}"><i class="fas fa-trash"></i> Delete</button>
                </td>
            </tr>
        `}).join('');

        renderTable('#stocksTable', ['ID', 'Store', 'Product', 'Qty', 'Actions'], rows);
        qs('#stocksTable').insertAdjacentHTML('afterbegin', controlsHtml);
        qs('#stocksTable').insertAdjacentHTML('beforeend', renderPagination());
    };

    const renderEmployees = () => {
        const emps = isIT() ? state.employees : state.employees.filter((e) => e.store_id === state.session.store_id);
        const rows = emps.map((e) => {
            let roleBadge = 'secondary';
            let roleIcon = '👷';
            if (e.employee_role === 'chief') {
                roleBadge = 'warning';
                roleIcon = '👔';
            } else if (e.employee_role === 'it') {
                roleBadge = 'danger';
                roleIcon = '👨‍💻';
            }
            return `
            <tr>
                <td><strong>${e.employee_id}</strong></td>
                <td><i class="fas fa-user-circle" style="color: #00b894; margin-right: 0.5em;"></i> <strong>${e.employee_name}</strong></td>
                <td><i class="fas fa-envelope"></i> ${e.employee_email}</td>
                <td><span class="badge text-bg-${roleBadge} badge-role" style="font-size: 0.9em; padding: 0.5em 0.8em;">${roleIcon} ${e.employee_role.toUpperCase()}</span></td>
                <td><i class="fas fa-briefcase"></i> ${e.store_name ?? '-'}</td>
            </tr>
        `}).join('');
        renderTable('#employeesTable', ['ID', 'Name', 'Email', 'Role', 'Store'], rows);
    };

    const refreshData = async () => {
        [state.products, state.stocks] = await Promise.all([
            fetchListOrFallback('products', LOCAL_PRODUCTS),
            fetchListOrFallback('stocks', LOCAL_STOCKS)
        ]);

        state.products = Array.isArray(state.products) ? state.products : [];
        state.stocks = Array.isArray(state.stocks) ? state.stocks : [];

        state.employees = [...LOCAL_EMPLOYEES];

        await refreshReferences();

        renderProducts();
        renderBrands();
        renderCategories();
        renderStores();
        renderStocks();
        if (canManageEmployees()) renderEmployees();

        updateHeroStats();

        // Remove stale alerts if all datasets loaded successfully.
        clearAlert();
    };

    const refreshHeroStatsPublic = async () => {
        const [products, brands, stores] = await Promise.all([
            fetchListOrFallback('products', LOCAL_PRODUCTS),
            fetchListOrFallback('brands', LOCAL_BRANDS),
            fetchListOrFallback('stores', LOCAL_STORES)
        ]);

        state.products = Array.isArray(products) ? products : [];
        state.brands = Array.isArray(brands) ? brands : [];
        state.stores = Array.isArray(stores) ? stores : [];
        state.employees = [...LOCAL_EMPLOYEES];

        updateHeroStats();
    };

    const updateHeroStats = () => {
        const countUp = (el, target) => {
            if (!el) return;
            const duration = 700;
            const start = performance.now();
            const from = parseInt(el.textContent, 10) || 0;
            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(from + (target - from) * ease);
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };

        countUp(document.getElementById('statProducts'), state.products.length);
        countUp(document.getElementById('statBrands'), state.brands ? state.brands.length : 0);
        countUp(document.getElementById('statStores'), state.stores ? state.stores.length : 0);
        countUp(document.getElementById('statEmployees'), state.employees ? state.employees.length : 0);
    };

    const openView = (view) => {
        document.querySelectorAll('.view-pane').forEach((pane) => pane.classList.add('d-none'));
        qs(`#view-${view}`).classList.remove('d-none');
        document.querySelectorAll('#menuTabs .nav-link').forEach((n) => n.classList.remove('active'));
        qs(`#menuTabs [data-view="${view}"]`).classList.add('active');
    };

    const handleLogin = async (event) => {
        event.preventDefault();
        clearAlert();
        const formData = getFormData('#loginForm');

        try {
            const session = buildLocalSession(formData.email, formData.password);

            if (!session) {
                throw new Error('Invalid email or password.');
            }

            state.session = session;
            saveSession();
            toggleAuthUI();
            applyRoleLocks();
            await refreshData();

            try {
                await fillProfile();
            } catch (error) {
                // Keep app usable even if profile refresh fails once.
            }

            showAlert('success', 'Login successful.');
        } catch (error) {
            showAlert('danger', error.message);
        }
    };

    const fillProfile = async () => {
        const me = await ApiClient.get('employees', state.session.employee_id);
        const form = qs('#profileForm');
        form.employee_name.value = me.employee_name;
        form.employee_email.value = me.employee_email;
    };

    const handleCrudSubmit = async (resource, idKey, selector, optionalKeys = []) => {
        const payload = normalizeOptional(getFormData(selector), optionalKeys);
        const id = payload[idKey];
        delete payload[idKey];

        if (resource === 'stocks' && !id) {
            showAlert('warning', 'Stock creation is disabled here. Click Edit on an existing stock row to update it.');
            return;
        }

        if (resource === 'employees' && isChief()) {
            payload.store_id = state.session.store_id;
            payload.employee_role = 'employee';
        }

        if (resource === 'stocks' && !isIT()) {
            payload.store_id = state.session.store_id;
        }

        try {
            if (id) {
                await ApiClient.update(resource, id, payload);
                showAlert('success', `${resource.slice(0, -1)} updated.`);
            } else {
                await ApiClient.create(resource, payload);
                showAlert('success', `${resource.slice(0, -1)} created.`);
            }
            resetForm(selector);
            await refreshData();
        } catch (error) {
            showAlert('danger', error.message);
        }
    };

    const handleProfileSubmit = async (event) => {
        event.preventDefault();
        const formData = getFormData('#profileForm');
        const payload = {
            store_id: state.session.store_id,
            employee_name: formData.employee_name,
            employee_email: formData.employee_email,
            employee_role: state.session.role
        };

        if (formData.employee_password && formData.employee_password.trim() !== '') {
            payload.employee_password = formData.employee_password;
        }

        try {
            const updated = await ApiClient.update('employees', state.session.employee_id, payload);
            state.session.name = updated.employee_name;
            saveSession();
            toggleAuthUI();
            qs('#profileForm').employee_password.value = '';
            showAlert('success', 'Profile updated.');
        } catch (error) {
            showAlert('danger', error.message);
        }
    };

    const wireActions = () => {
        document.addEventListener('click', async (event) => {
            const actionEl = event.target.closest('[data-act]');
            const action = actionEl?.dataset.act;

            if (!action) return;

            if (action === 'product-page') {
                const requestedPage = Number(actionEl?.dataset.page || 1);
                if (!Number.isNaN(requestedPage)) {
                    state.productPage = requestedPage;
                    renderProducts();
                }

                return;
            }

            if (action === 'stock-page') {
                const requestedPage = Number(actionEl?.dataset.page || 1);
                if (!Number.isNaN(requestedPage)) {
                    state.stockPage = requestedPage;
                    renderStocks();
                }

                return;
            }

            const id = actionEl?.dataset.id;
            if (!id) return;

            try {
                if (action.startsWith('delete-')) {
                    const type = action.replace('delete-', '');
                    const resourceMap = {
                        product: 'products',
                        brand: 'brands',
                        category: 'categories',
                        store: 'stores',
                        stock: 'stocks',
                        employee: 'employees'
                    };
                    const resource = resourceMap[type] || `${type}s`;
                    if (!confirm('Confirm deletion?')) return;
                    await ApiClient.remove(resource, id);
                    await refreshData();
                    showAlert('success', 'Deleted successfully.');
                    return;
                }

                if (action.startsWith('edit-')) {
                    const type = action.replace('edit-', '');
                    const collectionMap = {
                        product: state.products,
                        brand: state.brands,
                        category: state.categories,
                        store: state.stores,
                        stock: state.stocks,
                        employee: state.employees
                    };
                    const collection = collectionMap[type] || [];
                    const item = collection.find((x) => String(x[`${type}_id`] ?? x.stock_id ?? x.store_id ?? x.product_id) === String(id));
                    if (!item) return;

                    if (type === 'product') {
                        const f = qs('#productForm');
                        f.product_id.value = item.product_id;
                        f.product_name.value = item.product_name;
                        f.brand_id.value = item.brand_id;
                        f.category_id.value = item.category_id;
                        f.model_year.value = item.model_year;
                        f.list_price.value = item.list_price;
                        openView('products');
                    } else if (type === 'brand') {
                        const f = qs('#brandForm');
                        f.brand_id.value = item.brand_id;
                        f.brand_name.value = item.brand_name;
                        openView('brands');
                    } else if (type === 'category') {
                        const f = qs('#categoryForm');
                        f.category_id.value = item.category_id;
                        f.category_name.value = item.category_name;
                        openView('categories');
                    } else if (type === 'store') {
                        const f = qs('#storeForm');
                        Object.keys(item).forEach((k) => { if (f[k]) f[k].value = item[k] ?? ''; });
                        openView('stores');
                    } else if (type === 'stock') {
                        const f = qs('#stockForm');
                        const stockProductSearch = qs('#stockProductSearch');
                        if (stockProductSearch) {
                            stockProductSearch.value = '';
                            updateStockProductSelect();
                        }
                        f.stock_id.value = item.stock_id;
                        f.store_id.value = item.store_id;
                        f.product_id.value = item.product_id;
                        f.quantity.value = item.quantity;
                        openView('stocks');
                    }
                }
            } catch (error) {
                showAlert('danger', error.message);
            }
        });

        qs('#loginForm').addEventListener('submit', handleLogin);
        qs('#logoutBtn').addEventListener('click', logout);

        qs('#brandForm').addEventListener('submit', (e) => { e.preventDefault(); handleCrudSubmit('brands', 'brand_id', '#brandForm'); });
        qs('#categoryForm').addEventListener('submit', (e) => { e.preventDefault(); handleCrudSubmit('categories', 'category_id', '#categoryForm'); });
        qs('#storeForm').addEventListener('submit', (e) => { e.preventDefault(); handleCrudSubmit('stores', 'store_id', '#storeForm', ['phone', 'email', 'street', 'city', 'state', 'zip_code']); });
        qs('#productForm').addEventListener('submit', (e) => { e.preventDefault(); handleCrudSubmit('products', 'product_id', '#productForm'); });
        qs('#stockForm').addEventListener('submit', (e) => { e.preventDefault(); handleCrudSubmit('stocks', 'stock_id', '#stockForm'); });
        qs('#employeeForm').addEventListener('submit', (e) => { e.preventDefault(); handleCrudSubmit('employees', 'employee_id', '#employeeForm'); });
        qs('#profileForm').addEventListener('submit', handleProfileSubmit);

        ['#brandReset', '#categoryReset', '#storeReset', '#productReset', '#stockReset'].forEach((selector) => {
            const btn = qs(selector);
            if (!btn) return;
            btn.addEventListener('click', () => {
                const formSelector = selector.replace('Reset', 'Form');
                resetForm(formSelector);

                if (selector === '#stockReset') {
                    const stockProductSearch = qs('#stockProductSearch');
                    if (stockProductSearch) {
                        stockProductSearch.value = '';
                    }
                    updateStockProductSelect();
                }
            });
        });

        ['#filterBrand', '#filterCategory', '#filterYear', '#filterMin', '#filterMax', '#sortProductBy', '#sortProductDir'].forEach((selector) => {
            qs(selector).addEventListener('input', () => {
                state.productPage = 1;
                renderProducts();
            });
        });

        qs('#productViewMode')?.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-mode]');
            if (!btn) return;
            state.productViewMode = btn.dataset.mode;

            qs('#productViewMode')?.querySelectorAll('[data-mode]').forEach((el) => {
                el.classList.toggle('active', el.dataset.mode === state.productViewMode);
            });

            renderProducts();
        });

        qs('#stockProductSearch')?.addEventListener('input', () => {
            updateStockProductSelect();
        });

        document.querySelectorAll('#menuTabs .nav-link').forEach((btn) => {
            btn.addEventListener('click', () => openView(btn.dataset.view));
        });

        document.addEventListener('change', (event) => {
            const actionEl = event.target.closest('[data-act]');
            const action = actionEl?.dataset.act;
            if (!action) return;

            if (action === 'stock-sort-by') {
                state.stockSortBy = actionEl.value;
                state.stockPage = 1;
                renderStocks();
                return;
            }

            if (action === 'stock-sort-dir') {
                state.stockSortDir = actionEl.value;
                state.stockPage = 1;
                renderStocks();
                return;
            }

            if (action === 'stock-filter-store') {
                state.stockFilterStore = actionEl.value;
                state.stockPage = 1;
                renderStocks();
                return;
            }

            if (action === 'stock-filter-qty') {
                state.stockFilterQty = actionEl.value;
                state.stockPage = 1;
                renderStocks();
            }
        });

        document.addEventListener('input', (event) => {
            const actionEl = event.target.closest('[data-act]');
            const action = actionEl?.dataset.act;
            if (action !== 'stock-filter-product') return;

            state.stockFilterProduct = actionEl.value;
            state.stockPage = 1;
            renderStocks();
        });
    };

    const bootstrap = async () => {
        wireActions();
        loadSession();
        toggleAuthUI();

        if (!state.session) {
            try {
                await refreshHeroStatsPublic();
            } catch (error) {
                state.products = [];
                state.brands = [];
                state.stores = [];
                state.employees = [];
                updateHeroStats();
            }

            return;
        }

        try {
            applyRoleLocks();
            await refreshData();

            try {
                await fillProfile();
            } catch (error) {
                // Keep session active if profile endpoint fails transiently.
            }
        } catch (error) {
            showAlert('danger', error.message);
            logout();
        }
    };

    return { bootstrap };
})();

document.addEventListener('DOMContentLoaded', () => {
    App.bootstrap();
});
