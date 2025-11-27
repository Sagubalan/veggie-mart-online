// --- DATA & STATE ---

let currentUser = null;
let cart = [];
let currentFilter = 'all';
let currentSearch = '';
let paymentTimer;
let timeLeft = 300; // 5 minutes in seconds

// Product data is now stored in an array for better management
const allProducts = [
    { id: 1, name: 'Fresh Spinach', price: 20, unit: 'bunch', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'leafy', rating: 4 },
    { id: 2, name: 'Organic Carrots', price: 50, unit: 'kg', image: 'https://images.unsplash.com/photo-1447175008436-054170c2e979?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'root', rating: 5 },
    { id: 3, name: 'Cherry Tomatoes', price: 60, unit: 'kg', image: 'https://images.unsplash.com/photo-1582284540020-8acbe03f4924?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'fruit', rating: 4 },
    { id: 4, name: 'Potatoes', price: 40, unit: 'kg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'root', rating: 4 },
    { id: 5, name: 'Bell Peppers', price: 60, unit: 'kg', image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'fruit', rating: 4 },
    { id: 6, name: 'Fresh Kale', price: 35, unit: 'bunch', image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'leafy', rating: 5 },
    { id: 7, name: 'Beetroot', price: 30, unit: 'kg', image: 'https://bivianodirect.com.au/wp-content/uploads/2020/07/products-A6D0DF72-8722-474B-BA93-45071A0C7559_d66172ae-b946-4e93-9fd9-f72707da520a.jpg', category: 'root', rating: 4 },
    { id: 8, name: 'Brinjal', price: 45, unit: 'kg', image: 'https://th.bing.com/th/id/OIP.jZz5wfd-EKbWscaMa3q3FAHaHa?rs=1&pid=ImgDetMain', category: 'fruit', rating: 4 },
    { id: 9, name: 'Fresh Lettuce', price: 25, unit: 'head', image: 'https://www.boldsky.com/img/2013/04/01-lettuce.jpg', category: 'leafy', rating: 4 },
    { id: 10, name: 'Raddish', price: 30, unit: 'bunch', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'root', rating: 3 },
    { id: 11, name: 'Zucchini', price: 30, unit: 'kg', image: 'https://www.jessicagavin.com/wp-content/uploads/2018/05/zucchini-2-1200.jpg', category: 'fruit', rating: 4 },
    { id: 12, name: 'Avocado', price: 120, unit: 'piece', image: 'https://www.inran.it/wp-content/uploads/2017/02/Avocado.jpg', category: 'exotic', rating: 5 },
    { id: 13, name: 'Broccoli', price: 60, unit: 'head', image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80', category: 'exotic', rating: 4 },
    { id: 14, name: 'Asparagus', price: 90, unit: 'bunch', image: 'https://www.thecookingmom.com/wp-content/uploads/2014/05/Asparagus2-440x293.jpg', category: 'exotic', rating: 5 },
    { id: 15, name: 'Cucumber', price: 30, unit: 'piece', image: 'https://i2.wp.com/hillsborough-homesteading.com/wp-content/uploads/2017/04/shutterstock_152912405.jpg?fit=5472%2C3648', category: 'fruit', rating: 4 },
    { id: 17, name: 'Cabbage', price: 35, unit: 'head', image: 'https://images.unsplash.com/photo-1598966733531-7f7e722bfa67?auto=format&fit=crop&w=600&q=80', category: 'leafy', rating: 4 },
    {id: 18, name: 'Sweet Corn', price: 25, unit: 'piece', image: 'https://images.unsplash.com/photo-1603052875581-3e6f44b0b5cb?auto=format&fit=crop&w=600&q=80', category: 'grain', rating: 5 },
    { id: 19, name: 'Ginger', price: 120, unit: 'kg', image: 'https://images.unsplash.com/photo-1590080875831-7b30c7b32c6d?auto=format&fit=crop&w=600&q=80', category: 'root', rating: 4 },
    { id: 20, name: 'Garlic', price: 150, unit: 'kg', image: 'https://images.unsplash.com/photo-1585238341986-7c3fbc5b31e7?auto=format&fit=crop&w=600&q=80', category: 'root', rating: 5 },
    { id: 21, name: 'Mushrooms', price: 80, unit: 'box', image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=600&q=80', category: 'exotic', rating: 4},
    { id: 23, name: 'Onions', price: 45, unit: 'kg', image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80', category: 'root', rating: 4 },
    { id: 24, name: 'Green Beans', price: 55, unit: 'kg', image: 'https://images.unsplash.com/photo-1625938142592-3cfdb35b0e8e?auto=format&fit=crop&w=600&q=80', category: 'fruit', rating: 4 },
    { id: 25, name: 'Mint Leaves', price: 15, unit: 'bunch', image: 'https://images.unsplash.com/photo-1587324438673-3b83c9d865b4?auto=format&fit=crop&w=600&q=80', category: 'leafy', rating: 5 },
];


// --- DOM ELEMENTS ---
const authPage = document.getElementById('authPage');
const verificationPage = document.getElementById('verificationPage');
const mainApp = document.getElementById('mainApp');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const userEmailDisplay = document.getElementById('userEmailDisplay');
const userAvatar = document.getElementById('userAvatar');
const productGrid = document.getElementById('productGrid');
const cartButton = document.getElementById('cartButton');
const cartSidebar = document.getElementById('cartSidebar');
const overlay = document.getElementById('overlay');
const searchBar = document.getElementById('searchBar');


// --- AUTHENTICATION ---

function switchAuthTab(tab) {
    loginForm.style.display = (tab === 'login') ? 'block' : 'none';
    signupForm.style.display = (tab === 'signup') ? 'block' : 'none';
    loginTab.classList.toggle('active', tab === 'login');
    signupTab.classList.toggle('active', tab === 'signup');
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function signup() {
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (!name || !email || !password || !confirmPassword) return alert('Please fill in all fields');
    if (!validateEmail(email)) return alert('Please enter a valid email address');
    if (password.length < 6) return alert('Password must be at least 6 characters');
    if (password !== confirmPassword) return alert('Passwords do not match');

    currentUser = { name, email, password, verified: false, address: null, phone: null };
    userEmailDisplay.textContent = email;
    authPage.style.display = 'none';
    verificationPage.style.display = 'flex';
}

function simulateEmailVerification() {
    if (currentUser) {
        currentUser.verified = true;
        showMainApp();
    }
}

function resendVerificationEmail() {
    alert('Verification email has been resent to ' + currentUser.email);
}

function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) return alert('Please enter both email and password');

    // For demo: if a user signed up, check their credentials. Otherwise, create a demo user.
    if (currentUser && currentUser.email === email && currentUser.password === password) {
        if (currentUser.verified) {
            showMainApp();
        } else {
            userEmailDisplay.textContent = email;
            authPage.style.display = 'none';
            verificationPage.style.display = 'flex';
        }
    } else if (!currentUser) {
        currentUser = {
            name: 'Demo User',
            email: email,
            verified: true,
            address: '123 Green Lane, Bangalore',
            phone: '+91 9876543210'
        };
        showMainApp();
    } else {
        alert('Invalid credentials');
    }
}

function showMainApp() {
    verificationPage.style.display = 'none';
    authPage.style.display = 'none';
    mainApp.style.display = 'flex'; // Use flex to ensure footer is at the bottom
    
    if (currentUser) {
        userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
        document.getElementById('profileName').textContent = currentUser.name;
        document.getElementById('profileEmail').textContent = currentUser.email;
        document.getElementById('profileAddress').textContent = currentUser.address || 'Not set';
        document.getElementById('profilePhone').textContent = currentUser.phone || 'Not set';
    }
    
    renderProducts();
    filterCategory('all');
}

function logout() {
    currentUser = null;
    cart = [];
    updateCart(); // Update UI
    
    mainApp.style.display = 'none';
    verificationPage.style.display = 'none';
    authPage.style.display = 'flex';
    hideProfile();
    
    // Reset forms
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupConfirmPassword').value = '';
    
    switchAuthTab('login');
}


// --- PROFILE MANAGEMENT ---

function showProfile() {
    if (!currentUser) return;
    document.getElementById('profileModal').classList.add('active');
    overlay.classList.add('active');
}

function hideProfile() {
    document.getElementById('profileModal').classList.remove('active');
    overlay.classList.remove('active');
    hideAddressForm();
}

function showAddressForm() {
    document.getElementById('addressForm').classList.add('active');
    if (currentUser.address) {
        // Simple pre-fill for demo
        document.getElementById('addressLine1').value = currentUser.address;
    }
    if (currentUser.phone) {
        document.getElementById('addressPhone').value = currentUser.phone;
    }
}

function hideAddressForm() {
    document.getElementById('addressForm').classList.remove('active');
}

function updateAddress() {
    const line1 = document.getElementById('addressLine1').value.trim();
    const city = document.getElementById('addressCity').value.trim();
    const state = document.getElementById('addressState').value.trim();
    const pincode = document.getElementById('addressPincode').value.trim();
    const phone = document.getElementById('addressPhone').value.trim();

    if (!line1 || !city || !state || !pincode || !phone) return alert('Please fill in all address fields');
    
    currentUser.address = `${line1}, ${city}, ${state} - ${pincode}`;
    currentUser.phone = phone;

    document.getElementById('profileAddress').textContent = currentUser.address;
    document.getElementById('profilePhone').textContent = currentUser.phone;
    
    hideAddressForm();
    alert('Address updated successfully');
}


// --- PRODUCT & CART LOGIC ---

function renderProducts() {
    productGrid.innerHTML = '';
    allProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = `product-card ${product.category}`;
        card.dataset.id = product.id;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" />
            <h2>${product.name}</h2>
            <p>₹${product.price}/${product.unit}</p>
            <p>${'⭐'.repeat(product.rating)}</p>
            <button>Add to Cart</button>
        `;
        card.querySelector('button').addEventListener('click', () => addToCart(product.id));
        productGrid.appendChild(card);
    });
}

function addToCart(productId) {
    if (!currentUser) return alert('Please login to add items to cart');

    const product = allProducts.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();

    const cartElement = document.getElementById('cartButton');
    cartElement.style.transform = 'scale(1.1)';
    setTimeout(() => { cartElement.style.transform = 'scale(1)'; }, 300);
}

function updateCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = cartCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = '₹0.00';
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" />
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeItem(${item.id})">Remove</button>
            </div>`;
    });
    cartItemsContainer.innerHTML = cartHTML;
    document.getElementById('cartTotal').textContent = `₹${total.toFixed(2)}`;
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(productId);
        } else {
            updateCart();
        }
    }
}

function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}


// --- FILTERS & SEARCH ---

function filterCategory(category) {
    currentFilter = category;
    applyFilters();

    document.querySelectorAll('.filters button').forEach(button => {
        button.classList.toggle('active', button.getAttribute('onclick').includes(`'${category}'`));
    });
}

function searchProducts() {
    currentSearch = searchBar.value.toLowerCase();
    applyFilters();
}

function applyFilters() {
    const products = document.querySelectorAll('.product-card');
    let hasResults = false;
    products.forEach(product => {
        const name = allProducts.find(p => p.id == product.dataset.id).name.toLowerCase();
        const categoryMatch = currentFilter === 'all' || product.classList.contains(currentFilter);
        const searchMatch = name.includes(currentSearch);
        
        if (categoryMatch && searchMatch) {
            product.style.display = 'flex';
            hasResults = true;
        } else {
            product.style.display = 'none';
        }
    });

    let noResults = productGrid.querySelector('.no-results');
    if (!hasResults && !noResults) {
        noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.textContent = 'No products found matching your search.';
        productGrid.appendChild(noResults);
    } else if (hasResults && noResults) {
        productGrid.removeChild(noResults);
    }
}


// --- PAYMENT LOGIC ---

function checkout() {
    if (!currentUser) return alert('Please login to checkout');
    if (!currentUser.address) {
        alert('Please add a delivery address in your profile');
        return showProfile();
    }
    if (cart.length === 0) return alert('Your cart is empty!');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('paymentModal').classList.add('active');
    overlay.classList.add('active'); // Keep overlay for payment modal
    
    document.getElementById('paymentProcess').style.display = 'block';
    document.getElementById('paymentSuccess').style.display = 'none';
    document.getElementById('paymentAmount').textContent = `₹${total.toFixed(2)}`;
    
    const orderId = 'VM-' + new Date().getTime();
    const qrData = `upi://pay?pa=vegshoppayment@upi&pn=VeggieMart&am=${total.toFixed(2)}&tn=Order ${orderId}&cu=INR`;
    document.getElementById('qrCodeImage').src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
    
    startPaymentTimer();
}

function startPaymentTimer() {
    timeLeft = 300;
    updateTimerDisplay();
    clearInterval(paymentTimer); // Clear any existing timer
    paymentTimer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(paymentTimer);
            alert('Payment time expired. Please try again.');
            closePayment();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('paymentTimer').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function completePayment() {
    clearInterval(paymentTimer);
    const paymentProcess = document.getElementById('paymentProcess');
    paymentProcess.innerHTML = `
        <div class="payment-processing">
            <h3>Processing Your Payment...</h3>
            <div class="spinner"></div>
            <p>Please wait while we verify your payment</p>
        </div>`;
    setTimeout(showPaymentSuccess, 2000);
}

function showPaymentSuccess() {
    document.getElementById('paymentProcess').style.display = 'none';
    const paymentSuccess = document.getElementById('paymentSuccess');
    const totalPaid = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

    paymentSuccess.innerHTML = `
        <div class="payment-done">
            <svg viewBox="0 0 24 24" width="64" height="64" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <h3>Payment Successful!</h3>
            <p>Thank you for your order. Your vegetables will be delivered soon.</p>
            <div class="order-summary">
                <h4>Order Summary</h4>
                <div class="summary-item"><span>Order ID:</span><strong>VM-${new Date().getTime()}</strong></div>
                <div class="summary-item"><span>Delivery Address:</span><strong>${currentUser.address}</strong></div>
                <div class="summary-item"><span>Total Paid:</span><strong>₹${totalPaid}</strong></div>
                <div class="summary-item"><span>Payment Method:</span><strong>UPI Payment</strong></div>
            </div>
            <p class="confirmation-email">A confirmation email has been sent to ${currentUser.email}</p>
            <button class="close-payment" onclick="closePayment(true)">Back to Shopping</button>
        </div>`;
    paymentSuccess.style.display = 'block';
}

function closePayment(isSuccess = false) {
    document.getElementById('paymentModal').classList.remove('active');
    clearInterval(paymentTimer);

    // *** BUG FIX: Only hide overlay if other modals are not active ***
    if (!document.getElementById('profileModal').classList.contains('active') && !document.getElementById('cartSidebar').classList.contains('active')) {
        overlay.classList.remove('active');
    }

    if (isSuccess) {
        cart = [];
        updateCart();
        if(cartSidebar.classList.contains('active')) {
            toggleCart();
        }
        resetPaymentUI();
    }
}

function resetPaymentUI() {
    const paymentProcess = document.getElementById('paymentProcess');
    // A more robust reset would rebuild all elements properly. This is simplified.
    paymentProcess.style.display = 'block'; 
    document.getElementById('paymentSuccess').style.display = 'none';
}


// --- INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    searchBar.addEventListener('input', searchProducts);
    cartButton.addEventListener('click', toggleCart);
    overlay.addEventListener('click', () => {
        if (document.getElementById('paymentModal').classList.contains('active')) {
            // Allow clicking away only if it's not in the success state
            if (document.getElementById('paymentSuccess').style.display !== 'block') {
                closePayment();
            }
        }
        if (document.getElementById('profileModal').classList.contains('active')) {
            hideProfile();
        }
        if (document.getElementById('cartSidebar').classList.contains('active')) {
            toggleCart();
        }
    });

    // Uncomment the block below to skip the login screen for faster testing
    /*
    currentUser = {
        name: 'Demo User',
        email: 'demo@veggiemart.com',
        verified: true,
        address: '123 Green Lane, Bangalore',
        phone: '+91 9344482850 '
    };
    showMainApp();
    */
});

