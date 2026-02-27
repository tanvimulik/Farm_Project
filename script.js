/**
 * FarmConnect - Complete MVP Frontend Script
 * Features: Farmer/Buyer Registration, Crop Listing, Orders, Payments, Real-time Updates
 */

// ============================================
// GLOBAL STATE
// ============================================
let authToken = localStorage.getItem('authToken');
let currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
let currentRole = localStorage.getItem('userRole') || null;
const API_BASE = 'http://localhost:5000/api';

// Import or use Socket.io if available
const socket = typeof io !== 'undefined' ? io('http://localhost:5000') : null;

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 20px;
        border-radius: 6px;
        color: white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#d73a49' : '#0366d6'};
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4000);
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// Voice notification helper
function speak(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-IN';
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    }
}

async function apiCall(endpoint, method = 'GET', body = null) {
    try {
        const url = `${API_BASE}${endpoint}`;
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...(authToken && { 'Authorization': `Bearer ${authToken}` })
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        console.log(`${method} ${url}`, body);
        const response = await fetch(url, options);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `API error: ${response.status}`);
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo(0, 0);
        console.log(`📄 Showing page: ${pageId}`);
    } else {
        console.error(`Page not found: ${pageId}`);
    }
}

function formatCurrency(amount) {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

// ============================================
// AUTHENTICATION
// ============================================

async function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const phone = form.querySelector('input[type="tel"]')?.value;
    const password = form.querySelector('input[type="password"]')?.value;

    if (!phone || !password) {
        showNotification('Please enter phone and password', 'error');
        return;
    }

    try {
        console.log('🔑 Logging in...');
        const data = await apiCall('/auth/login', 'POST', { phone, password });

        authToken = data.token;
        currentUser = data.user;
        currentRole = data.user.role;

        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('userRole', currentRole);
        localStorage.setItem('isLoggedIn', 'true');

        showNotification('✅ Login successful!', 'success');

        // Route to dashboard based on role
        if (currentRole === 'farmer') {
            loadFarmerDashboard();
            showPage('farmer-dashboard');
        } else if (currentRole === 'buyer') {
            loadBuyerDashboard();
            showPage('buyer-dashboard');
        } else if (currentRole === 'logistics') {
            showPage('logistics-dashboard');
        }

        form.reset();
    } catch (error) {
        showNotification(`Login failed: ${error.message}`, 'error');
    }
}

async function handleFarmerRegister(event) {
    event.preventDefault();
    const form = event.target;

    const name = form.querySelector('input[placeholder*="name"]')?.value;
    const phone = form.querySelector('input[type="tel"]')?.value;
    const village = form.querySelector('input[placeholder*="village"]')?.value;
    const farm_type = form.querySelector('select')?.value;
    const password = form.querySelector('input[type="password"]')?.value;

    if (!name || !phone || !village || !farm_type || !password) {
        showNotification('Please fill all required fields', 'error');
        return;
    }

    try {
        console.log('🚜 Registering farmer...');
        const data = await apiCall('/auth/register', 'POST', {
            name,
            phone,
            village,
            farm_type,
            password,
            role: 'farmer'
        });

        authToken = data.token;
        currentUser = data.user;
        currentRole = 'farmer';

        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('userRole', 'farmer');
        localStorage.setItem('isLoggedIn', 'true');

        showNotification('✅ Farmer registration successful!', 'success');

        setTimeout(() => {
            loadFarmerDashboard();
            showPage('farmer-dashboard');
        }, 500);

        form.reset();
    } catch (error) {
        showNotification(`Registration failed: ${error.message}`, 'error');
    }
}

async function handleBuyerRegister(event) {
    event.preventDefault();
    const form = event.target;

    const name = document.getElementById('buyer-name')?.value;
    const phone = document.getElementById('buyer-phone')?.value;
    const buyer_type = document.getElementById('buyer-type')?.value;
    const delivery_address = document.getElementById('buyer-address')?.value;
    const password = document.getElementById('buyer-password')?.value;

    console.log('📋 Buyer form data:', { name, phone, buyer_type, delivery_address });

    if (!name || !phone || !buyer_type || !delivery_address || !password) {
        showNotification('Please fill all required fields', 'error');
        return;
    }

    // Show loading
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Registering...';

    try {
        console.log('🛒 Registering buyer...');
        const data = await apiCall('/auth/register', 'POST', {
            name,
            phone,
            buyer_type,
            delivery_address,
            password,
            role: 'buyer'
        });

        authToken = data.token;
        currentUser = data.user;
        currentRole = 'buyer';

        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('userRole', 'buyer');
        localStorage.setItem('isLoggedIn', 'true');

        showNotification('✅ Buyer registration successful!', 'success');
        speak('Buyer registration successful');

        setTimeout(() => {
            loadBuyerDashboard();
            showPage('buyer-dashboard');
        }, 500);

        form.reset();
    } catch (error) {
        showNotification(`Registration failed: ${error.message}`, 'error');
        speak('Registration failed. Please try again.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

async function handleTruckRegister(event) {
    event.preventDefault();
    const form = event.target;

    const org_name = form.querySelector('input[placeholder*="organization"]')?.value;
    const phone = form.querySelector('input[type="tel"]')?.value;
    const total_trucks = parseInt(form.querySelector('input[type="number"]')?.value);
    const password = form.querySelector('input[type="password"]')?.value;

    if (!org_name || !phone || !total_trucks || !password) {
        showNotification('Please fill all required fields', 'error');
        return;
    }

    try {
        console.log('🚚 Registering truck organization...');
        const data = await apiCall('/auth/register', 'POST', {
            org_name,
            phone,
            total_trucks,
            password,
            role: 'logistics'
        });

        showNotification('✅ Registration successful! Please login.', 'success');
        showPage('login-page');
        form.reset();
    } catch (error) {
        showNotification(`Registration failed: ${error.message}`, 'error');
    }
}

function logout() {
    console.log('🚪 Logging out...');
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
    localStorage.removeItem('isLoggedIn');
    authToken = null;
    currentUser = {};
    currentRole = null;
    showNotification('✅ Logged out successfully', 'success');
    showPage('landing-page');
}

// ============================================
// FARMER DASHBOARD
// ============================================

async function loadFarmerDashboard() {
    try {
        console.log('🚜 Loading farmer dashboard...');

        // Fetch dashboard data (includes crops)
        const dashboardData = await apiCall('/farmers/dashboard');
        console.log('📊 Dashboard data received:', dashboardData);

        // Update stats
        document.getElementById('stat-active').textContent = dashboardData.activeListings || 0;
        document.getElementById('stat-earnings').textContent = formatCurrency(dashboardData.totalEarnings || 0);
        document.getElementById('stat-orders').textContent = dashboardData.totalOrders || 0;
        document.getElementById('stat-trucks').textContent = dashboardData.truckAssignments || 0;

        // Update farmer name if available
        if (dashboardData.farmer && dashboardData.farmer.name) {
            const welcomeElement = document.querySelector('.dashboard-header h2');
            if (welcomeElement) {
                welcomeElement.textContent = `Welcome, ${dashboardData.farmer.name}`;
            }
        }

        // Load market prices
        try {
            const pricesData = await apiCall('/market/prices');
            const pricesHtml = Object.entries(pricesData.prices || {})
                .map(([crop, data]) => `
                    <div class="card">
                        <h4>${crop.charAt(0).toUpperCase() + crop.slice(1)}</h4>
                        <div style="font-size: 24px; color: var(--primary); margin: 10px 0;">${formatCurrency(data.price)}/kg</div>
                        <p style="color: #666; font-size: 12px;">📍 ${data.location} • 📈 ${data.trend}</p>
                    </div>
                `)
                .join('');
            document.getElementById('market-prices').innerHTML = pricesHtml || '<p>No prices available</p>';
        } catch (err) {
            console.error('Error loading market prices:', err);
            // Show default market prices
            document.getElementById('market-prices').innerHTML = `
                <div class="card">
                    <h4>Onion</h4>
                    <div style="font-size: 24px; color: var(--primary); margin: 10px 0;">₹18/kg</div>
                    <p style="color: #666; font-size: 12px;">📍 Pune • 📈 +5%</p>
                </div>
                <div class="card">
                    <h4>Tomato</h4>
                    <div style="font-size: 24px; color: var(--primary); margin: 10px 0;">₹15/kg</div>
                    <p style="color: #666; font-size: 12px;">📍 Nashik • 📈 -2%</p>
                </div>
            `;
        }

        // Display farmer crops (from dashboard response)
        const crops = dashboardData.crops || [];
        console.log('🌾 Crops data:', crops);

        if (crops.length > 0) {
            const cropsHtml = crops
                .map(crop => `
                    <div class="card">
                        <div class="card-header">
                            <div>
                                <h4>${crop.cropType}</h4>
                                <p style="color: #666; font-size: 12px;">${crop.quantity} kg</p>
                            </div>
                            <span class="badge badge-${crop.status === 'available' ? 'success' : crop.status === 'clustered' ? 'info' : 'warning'}">${crop.status}</span>
                        </div>
                        <p style="margin: 10px 0; font-weight: 600;">Price: ${formatCurrency(crop.mandiPrice || 20)}/kg</p>
                        <p style="color: #666; font-size: 13px;">Expected Date: ${new Date(crop.expectedSaleDate).toLocaleDateString()}</p>
                        <p style="color: #666; font-size: 13px;">Listed: ${new Date(crop.createdAt).toLocaleDateString()}</p>
                        <div class="crop-actions" style="margin-top: 10px;">
                            <button class="btn btn-small btn-primary" onclick="viewCropDetails('${crop._id}')">View Details</button>
                            <button class="btn btn-small btn-secondary" onclick="editCrop('${crop._id}')">Edit</button>
                        </div>
                    </div>
                `)
                .join('');
            document.getElementById('farmer-crops').innerHTML = cropsHtml;
        } else {
            document.getElementById('farmer-crops').innerHTML = `
                <div style="text-align: center; color: #999; padding: 40px;">
                    <div style="font-size: 48px; margin-bottom: 20px;">🌾</div>
                    <h3>No crops listed yet</h3>
                    <p>Click "List New Crop" to get started and connect with buyers</p>
                    <button class="btn btn-primary" onclick="showPage('crop-listing')" style="margin-top: 15px;">
                        + List New Crop
                    </button>
                </div>
            `;
        }

        console.log('✅ Farmer dashboard loaded successfully');
    } catch (error) {
        console.error('❌ Failed to load farmer dashboard:', error);
        showNotification(`Failed to load dashboard: ${error.message}`, 'error');
    }
}

// Helper functions for crop management
function viewCropDetails(cropId) {
    console.log('👁️ Viewing crop details:', cropId);
    // TODO: Implement crop details modal
    showNotification('Crop details feature coming soon!', 'info');
}

function editCrop(cropId) {
    console.log('✏️ Editing crop:', cropId);
    // TODO: Implement crop editing
    showNotification('Crop editing feature coming soon!', 'info');
}

// Format currency helper
function formatCurrency(amount) {
    if (typeof amount !== 'number') {
        amount = parseFloat(amount) || 0;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
}

// Handle crop listing form submission
async function handleCropListing(event) {
    event.preventDefault();
    console.log('🌾 Handling crop listing...');
    
    const form = event.target;
    const cropType = document.getElementById('crop-type')?.value;
    const quantity = parseInt(document.getElementById('crop-quantity')?.value);
    const expectedSaleDate = document.getElementById('crop-sale-date')?.value;

    console.log('📋 Crop data:', { cropType, quantity, expectedSaleDate });

    // Validation
    if (!cropType) {
        showNotification('Please select a crop type', 'error');
        return;
    }

    if (!quantity || quantity <= 0) {
        showNotification('Please enter a valid quantity', 'error');
        return;
    }

    if (!expectedSaleDate) {
        showNotification('Please select expected sale date', 'error');
        return;
    }

    // Show loading
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Listing Crop...';

    try {
        console.log('📤 Sending crop listing to API...');
        const result = await apiCall('/crops', 'POST', {
            cropType,
            quantity,
            expectedSaleDate,
            status: 'available'
        });

        console.log('✅ Crop listed successfully:', result);
        showNotification('✅ Crop listed successfully!', 'success');
        speak('Crop listed successfully');

        // Reset form
        form.reset();

        // Refresh dashboard and go back
        setTimeout(async () => {
            await loadFarmerDashboard();
            showPage('farmer-dashboard');
        }, 1000);

    } catch (error) {
        console.error('❌ Failed to list crop:', error);
        showNotification(`Failed to list crop: ${error.message}`, 'error');
        speak('Failed to list crop. Please try again.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

// ============================================
// BUYER DASHBOARD & MARKETPLACE
// ============================================

async function loadBuyerDashboard() {
    try {
        console.log('🛒 Loading buyer dashboard...');

        // Load market prices
        try {
            const pricesData = await apiCall('/market/prices');
            const pricesHtml = Object.entries(pricesData.prices || {})
                .map(([crop, data]) => `
                    <div class="card">
                        <h4>${crop.charAt(0).toUpperCase() + crop.slice(1)}</h4>
                        <div style="font-size: 24px; color: var(--primary); margin: 10px 0;">${formatCurrency(data.price)}/kg</div>
                        <p style="color: #666; font-size: 12px;">📍 ${data.location}</p>
                    </div>
                `)
                .join('');
            const pricesContainer = document.getElementById('buyer-market-prices');
            if (pricesContainer) {
                pricesContainer.innerHTML = pricesHtml || '<p>No prices available</p>';
            }
        } catch (err) {
            console.error('Error loading market prices:', err);
        }

        // Load available crops
        await searchCrops();
    } catch (error) {
        showNotification(`Failed to load dashboard: ${error.message}`, 'error');
    }
}

async function searchCrops() {
    try {
        const searchTerm = document.getElementById('search-crops')?.value || '';
        const endpoint = searchTerm ? `/crops?cropType=${encodeURIComponent(searchTerm)}` : '/crops';

        console.log(`🔍 Searching crops: ${searchTerm || 'all'}`);
        const data = await apiCall(endpoint);
        const crops = data.crops || [];

        const cropsHtml = crops
            .map(
                crop => `
            <div class="card" onclick="showCropDetails('${crop._id}', '${crop.cropType}', ${crop.mandiPrice}, '${crop.farmerName}', '${crop.village}', ${crop.quantity})">
                <div class="card-header">
                    <div>
                        <h4>${crop.cropType}</h4>
                        <p style="color: #666; font-size: 12px;">${crop.farmerName || 'Verified Farmer'}</p>
                    </div>
                    <span class="badge badge-success">Available</span>
                </div>
                <p style="margin: 10px 0;">📦 <strong>${crop.quantity} kg</strong></p>
                <p style="color: var(--primary); font-size: 16px; font-weight: bold;">${formatCurrency(crop.mandiPrice)}/kg</p>
                <p style="color: #666; font-size: 12px;">📍 ${crop.village} • ⏱️ 2-3 days</p>
                <button class="btn btn-primary btn-full" style="margin-top: 10px;">View Details</button>
            </div>
        `
            )
            .join('');

        const container = document.getElementById('available-crops');
        if (container) {
            container.innerHTML =
                cropsHtml || '<p style="text-align: center; color: #999; padding: 40px;">No crops found. Try different search terms.</p>';
        }
    } catch (error) {
        showNotification(`Search failed: ${error.message}`, 'error');
    }
}

function showCropDetails(cropId, cropType, mandiPrice, farmerName, location, quantity) {
    console.log(`👀 Viewing crop: ${cropType}`);

    // Update modal content
    document.getElementById('crop-name').textContent = cropType;
    document.getElementById('crop-farmer-name').textContent = farmerName || 'Verified Farmer';
    document.getElementById('crop-quantity').textContent = `${quantity} kg`;
    document.getElementById('crop-location').textContent = location || 'Maharashtra';
    document.getElementById('modal-mandi-price').textContent = formatCurrency(mandiPrice);

    const transportFee = 200;
    const platformFee = 200;
    const finalPrice = mandiPrice + transportFee + platformFee;

    document.getElementById('modal-transport-fee').textContent = formatCurrency(transportFee);
    document.getElementById('modal-platform-fee').textContent = formatCurrency(platformFee);
    document.getElementById('modal-final-price').textContent = formatCurrency(finalPrice);

    // Store current crop ID in global scope
    window.currentCropId = cropId;
    window.currentCropPrice = finalPrice;

    document.getElementById('crop-details-modal').classList.add('active');
    document.getElementById('order-quantity').focus();
}

function closeCropDetails() {
    document.getElementById('crop-details-modal').classList.remove('active');
}

async function placeOrder() {
    const quantity = parseInt(document.getElementById('order-quantity')?.value);

    if (!quantity || quantity < 1) {
        showNotification('Please enter valid quantity', 'error');
        return;
    }

    if (!window.currentCropId) {
        showNotification('No crop selected', 'error');
        return;
    }

    try {
        console.log(`📦 Placing order for crop ${window.currentCropId}, qty: ${quantity}`);
        const data = await apiCall(`/orders/${window.currentCropId}/quick-order`, 'POST', {
            quantity
        });

        showNotification('✅ Order placed successfully!', 'success');
        closeCropDetails();

        // Show payment tracker with order details
        setTimeout(() => {
            showPaymentTracker(data);
        }, 500);
    } catch (error) {
        showNotification(`Order failed: ${error.message}`, 'error');
    }
}

// ============================================
// PAYMENT TRACKING
// ============================================

function showPaymentTracker(orderData = null) {
    console.log('💰 Showing payment tracker');

    // Calculate payment split
    const totalAmount = window.currentCropPrice || 2576;
    const farmerShare = Math.round(totalAmount * 0.73);
    const truckShare = Math.round(totalAmount * 0.10);
    const hubShare = Math.round(totalAmount * 0.04);
    const platformShare = totalAmount - farmerShare - truckShare - hubShare;

    document.getElementById('pay-total').textContent = formatCurrency(totalAmount);
    document.getElementById('pay-farmer').textContent = formatCurrency(farmerShare);
    document.getElementById('pay-truck').textContent = formatCurrency(truckShare);
    document.getElementById('pay-hub').textContent = formatCurrency(hubShare);
    document.getElementById('pay-plat').textContent = formatCurrency(platformShare);

    document.getElementById('payment-tracker-modal').classList.add('active');
}

function closePaymentTracker() {
    document.getElementById('payment-tracker-modal').classList.remove('active');
}

// ============================================
// UTILITIES
// ============================================

function highlightRole(role) {
    // Just for UX
    console.log(`Selected role: ${role}`);
}

// ============================================
// PAGE INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 FarmConnect initialized');

    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const storedRole = localStorage.getItem('userRole');

    if (isLoggedIn && authToken && storedRole) {
        console.log(`✅ User already logged in as ${storedRole}`);
        currentRole = storedRole;

        if (storedRole === 'farmer') {
            loadFarmerDashboard();
            showPage('farmer-dashboard');
        } else if (storedRole === 'buyer') {
            loadBuyerDashboard();
            showPage('buyer-dashboard');
        }
    } else {
        console.log('📍 Showing landing page');
        showPage('landing-page');
    }

    // Add event listeners for search
    const searchButton = document.querySelector('button[onclick="searchCrops()"]');
    const searchInput = document.getElementById('search-crops');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchCrops();
            }
        });
    }
});

// ============================================
// SOCKET.IO REAL-TIME UPDATES (Optional)
// ============================================

if (socket) {
    socket.on('price-update', (data) => {
        console.log('📊 Market price updated:', data);
        // Update UI with new prices
        loadFarmerDashboard();
        loadBuyerDashboard();
    });

    socket.on('order-status-change', (data) => {
        console.log('📦 Order status changed:', data);
        showNotification(`Order ${data.orderId} status: ${data.status}`, 'info');
    });

    socket.on('truck-assigned', (data) => {
        console.log('🚚 Truck assigned:', data);
        showNotification(`Truck assigned to your order!`, 'success');
    });
}

// ============================================
// Export for testing
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        apiCall,
        showNotification,
        handleLogin,
        handleFarmerRegister,
        handleBuyerRegister,
        logout
    };
}
