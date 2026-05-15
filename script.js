/* ============================================
   mLRS Module - JavaScript
   ============================================ */

// DOM Elements
const header = document.getElementById('header');
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const faqItems = document.querySelectorAll('.faq-item');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// ============================================
// Header Scroll Effect
// ============================================
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Add shadow to header on scroll
    if (scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Show/hide scroll to top button
    if (scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================
// Mobile Navigation Toggle
// ============================================
function toggleMobileNav() {
    nav.classList.toggle('active');
    navToggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
}

function closeMobileNav() {
    nav.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        const headerHeight = header.offsetHeight;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerHeight;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================
// Tab Functionality
// ============================================
function switchTab(tabId) {
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabId) {
            btn.classList.add('active');
        }
    });
    
    tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `tab-${tabId}`) {
            content.classList.add('active');
        }
    });
}

// ============================================
// FAQ Accordion
// ============================================
function toggleFaq(item) {
    // Close other FAQ items
    faqItems.forEach(otherItem => {
        if (otherItem !== item) {
            otherItem.classList.remove('active');
        }
    });
    
    item.classList.toggle('active');
}

// ============================================
// Contact Form Handling
// ============================================
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!data.name || !data.phone) {
        showToast('Vui lòng điền đầy đủ thông tin bắt buộc!', 'error');
        return;
    }
    
    // Simulate form submission (in real scenario, send to server)
    console.log('Form submitted:', data);
    
    // Show success toast
    showToast('Gửi yêu cầu thành công! Chúng tôi sẽ liên hệ với bạn sớm.');
    
    // Reset form
    e.target.reset();
}

// ============================================
// Toast Notification
// ============================================
function showToast(message, type = 'success') {
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('.toast-icon');
    
    toastMessage.textContent = message;
    
    // Update toast color based on type
    if (type === 'error') {
        toast.style.background = 'var(--accent)';
    } else {
        toast.style.background = 'var(--success)';
    }
    
    // Show toast
    toast.classList.add('visible');
    
    // Hide toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('visible');
    }, 4000);
}

// ============================================
// Scroll to Top
// ============================================
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ============================================
// Intersection Observer for Animations
// ============================================
function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animatedElements = document.querySelectorAll('.benefit-card, .pricing-card, .pinout-card, .faq-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add CSS for animated elements
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animationStyle);

// ============================================
// Smooth Scroll for All Anchor Links
// ============================================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            
            // Close mobile nav if open
            closeMobileNav();
            
            // Smooth scroll to target
            smoothScrollTo(target);
        });
    });
}

// ============================================
// Keyboard Navigation Support
// ============================================
function setupKeyboardNavigation() {
    // Close mobile nav on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileNav();
        }
    });
    
    // Focus trap in mobile nav
    nav.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && nav.classList.contains('active')) {
            const focusableElements = nav.querySelectorAll('a, button');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
}

// ============================================
// Preload Critical Resources
// ============================================
function preloadResources() {
    // Preload fonts
    const fonts = [
        'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
    ];
    
    fonts.forEach(font => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = font;
        document.head.appendChild(link);
    });
}

// ============================================
// Service Worker Registration (for PWA support)
// ============================================
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // In production, uncomment below to register service worker
            // navigator.serviceWorker.register('/sw.js').catch(console.error);
        });
    }
}

// ============================================
// Performance Monitoring
// ============================================
function measurePerformance() {
    if (window.performance) {
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            const pageLoadTimeSeconds = (pageLoadTime / 1000).toFixed(2);
            console.log(`Page loaded in ${pageLoadTimeSeconds} seconds`);
        });
    }
}

// ============================================
// Touch Support for Mobile
// ============================================
function setupTouchSupport() {
    // Add touch feedback for buttons
    document.querySelectorAll('.btn, .tab-btn, .faq-question').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// ============================================
// Resize Handler
// ============================================
let resizeTimeout;
function handleResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Close mobile nav on resize to desktop
        if (window.innerWidth > 768 && nav.classList.contains('active')) {
            closeMobileNav();
        }
        
        // Re-trigger scroll handler for responsive adjustments
        handleScroll();
    }, 250);
}

// ============================================
// Cart Functionality
// ============================================
let cart = JSON.parse(localStorage.getItem('mlrsCart')) || [];

const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotalItems = document.getElementById('cartTotalItems');
const checkoutBtn = document.getElementById('checkoutBtn');

function saveCart() {
    localStorage.setItem('mlrsCart', JSON.stringify(cart));
}

function updateCartUI() {
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartItems.innerHTML = '';
        cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
        renderCartItems();
    }
}

function formatPrice(price) {
    if (typeof price === 'string' && isNaN(price)) {
        return price;
    }
    return parseInt(price).toLocaleString('vi-VN') + 'đ';
}

function renderCartItems() {
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item" data-index="${index}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<svg viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\'><rect x=\\'2\\' y=\\'7\\' width=\\'20\\' height=\\'15\\' rx=\\'2\\'></rect></svg>'">
            </div>
            <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-desc">${item.desc}</span>
                <span class="cart-item-price">${formatPrice(item.price)}</span>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `).join('');
    
    cartTotalItems.textContent = cart.length;
    updateCartTotal();
}

function updateCartTotal() {
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const total = cart.reduce((sum, item) => {
        const price = parseInt(item.price);
        return sum + (isNaN(price) ? 0 : price);
    }, 0);
    
    if (total > 0) {
        cartTotalPrice.textContent = total.toLocaleString('vi-VN') + 'đ';
    } else {
        cartTotalPrice.textContent = 'Liên hệ';
    }
}


function addToCart(name, desc, price, image = 'pic/1.png') {
    const existingIndex = cart.findIndex(item => item.name === name);
    
    if (existingIndex === -1) {
        cart.push({ name, desc, price, image });
        saveCart();
        updateCartUI();
        showToast(`Đã thêm "${name}" vào giỏ hàng!`);
    } else {
        showToast(`"${name}" đã có trong giỏ hàng!`, 'info');
    }
}

window.removeFromCart = function(index) {
    const removedItem = cart[index];
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    showToast(`Đã xóa "${removedItem.name}" khỏi giỏ hàng`);
}

function openCart() {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Auto-fill customer info if logged in
    const currentUser = getCurrentUser();
    if (currentUser) {
        document.getElementById('customerName').value = currentUser.name || '';
        document.getElementById('customerPhone').value = currentUser.phone || '';
    }
}

function closeCart() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

function initCart() {
    cartBtn.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartModal.classList.contains('active')) {
            closeCart();
        }
    });
    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            // Get customer info
            const customerName = document.getElementById('customerName').value.trim();
            const customerPhone = document.getElementById('customerPhone').value.trim();
            const customerAddress = document.getElementById('customerAddress').value.trim();
            
            // Validate required fields
            if (!customerName || !customerPhone) {
                showToast('Vui lòng nhập họ tên và số điện thoại!', 'error');
                document.getElementById('customerName').focus();
                return;
            }
            
            const itemsList = cart.map((item, i) => `${i + 1}. ${item.name} - ${formatPrice(item.price)}\n   - ${item.desc}`).join('\n');
            const total = cart.reduce((sum, item) => {
                const price = parseInt(item.price);
                return sum + (isNaN(price) ? 0 : price);
            }, 0);
            const totalFormatted = total > 0 ? total.toLocaleString('vi-VN') + 'đ' : 'Liên hệ';
            
            const message = `🛒 YÊU CẦU ĐẶT HÀNG - mLRS Module

📦 Sản phẩm đặt mua:
${itemsList}

💰 Tổng cộng: ${totalFormatted}

👤 THÔNG TIN GIAO HÀNG:
🌐 Họ tên: ${customerName}
📞 SĐT: ${customerPhone}
📍 Địa chỉ: ${customerAddress || 'Chưa cung cấp'}

Cảm ơn quý khách!`;

            // Copy to clipboard and open Facebook
            navigator.clipboard.writeText(message).then(() => {
                // Open Facebook Messenger
                window.open('https://m.me/61589504673045', '_blank');
                showToast('Đã copy đơn hàng! Dán vào Messenger để đặt hàng.');
            }).catch(() => {
                // Fallback: just open Facebook
                window.open('https://m.me/61589504673045', '_blank');
                showToast('Vui lòng gửi yêu cầu qua Messenger!');
            });
        }
    });
    
    updateCartUI();
}

function initProductSlider() {
    const productImages = document.querySelectorAll('.product-image');
    const navDots = document.querySelectorAll('.nav-dot');
    let currentIndex = 0;
    let autoplayInterval;

    function showImage(index) {
        productImages.forEach((img, i) => {
            img.classList.remove('active');
            navDots[i].classList.remove('active');
        });
        productImages[index].classList.add('active');
        navDots[index].classList.add('active');
        currentIndex = index;
    }

    function nextImage() {
        const next = (currentIndex + 1) % productImages.length;
        showImage(next);
    }

    function prevImage() {
        const prev = (currentIndex - 1 + productImages.length) % productImages.length;
        showImage(prev);
    }

    function startAutoplay() {
        autoplayInterval = setInterval(nextImage, 4000);
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    // Click on nav dots
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showImage(index);
            stopAutoplay();
            startAutoplay();
        });
    });

    // Touch/swipe support
    const productFrame = document.querySelector('.product-frame');
    if (productFrame) {
        let touchStartX = 0;
        let touchEndX = 0;

        productFrame.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        productFrame.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    nextImage();
                } else {
                    prevImage();
                }
                stopAutoplay();
                startAutoplay();
            }
        }
    }

    // Start autoplay
    startAutoplay();

    // Pause on hover
    const showcaseMain = document.querySelector('.showcase-main');
    if (showcaseMain) {
        showcaseMain.addEventListener('mouseenter', stopAutoplay);
        showcaseMain.addEventListener('mouseleave', startAutoplay);
    }
}

// ============================================
// Config Preview Tabs
// ============================================
function initConfigPreview() {
    const previewTabs = document.querySelectorAll('.preview-tab');
    const previewContents = document.querySelectorAll('.preview-content');

    previewTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.preview;
            
            previewTabs.forEach(t => t.classList.remove('active'));
            previewContents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`preview-${targetId}`).classList.add('active');
        });
    });
}

// ============================================
// Initialize All Event Listeners
// ============================================
function initializeEventListeners() {
    // Scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Navigation toggle
    navToggle.addEventListener('click', toggleMobileNav);
    
    // Tab buttons
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    
    // FAQ items
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => toggleFaq(item));
    });
    
    // Contact form
    contactForm.addEventListener('submit', handleFormSubmit);
    
    // Scroll to top button
    scrollTopBtn.addEventListener('click', scrollToTop);
    
    // Resize handler
    window.addEventListener('resize', handleResize, { passive: true });
}

// ============================================
// Authentication System
// ============================================
const AUTH_KEY = 'mlrsUsers';
const CURRENT_USER_KEY = 'mlrsCurrentUser';

// Get all users from localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem(AUTH_KEY)) || [];
}

// Save users to localStorage
function saveUsers(users) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

// Get current logged in user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY)) || null;
}

// Set current user (login)
function setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

// Clear current user (logout)
function clearCurrentUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
}

// Register new user
function registerUser(name, email, phone, password) {
    const users = getUsers();
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email đã được sử dụng!' };
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        phone,
        password, // In production, this should be hashed!
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // Auto login after register
    setCurrentUser(newUser);
    
    return { success: true, message: 'Đăng ký thành công!', user: newUser };
}

// Login user
function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        return { success: true, message: 'Đăng nhập thành công!', user };
    }
    
    return { success: false, message: 'Email hoặc mật khẩu không đúng!' };
}

// Logout user
function logoutUser() {
    clearCurrentUser();
    updateAuthUI();
    showToast('Đã đăng xuất!');
}

// Update auth UI based on login state
function updateAuthUI() {
    const authBtn = document.getElementById('authBtn');
    const authBtnText = document.getElementById('authBtnText');
    const userDropdown = document.getElementById('userDropdown');
    const headerUserName = document.getElementById('headerUserName');

    const currentUser = getCurrentUser();

    if (currentUser) {
        // User is logged in - hide auth button, show user dropdown
        authBtn.classList.add('hidden');
        userDropdown.classList.add('active');
        headerUserName.textContent = currentUser.name;
    } else {
        // User is not logged in - show auth button, hide user dropdown
        authBtn.classList.remove('hidden');
        userDropdown.classList.remove('active');
        authBtnText.textContent = 'Đăng nhập';
    }
}

// Open auth modal
function openAuthModal(mode = 'login') {
    const authModal = document.getElementById('authModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authUserInfo = document.getElementById('authUserInfo');
    const authTitle = document.getElementById('authTitle');
    
    const currentUser = getCurrentUser();
    
    if (currentUser) {
        // Show user info
        loginForm.style.display = 'none';
        registerForm.style.display = 'none';
        authUserInfo.style.display = 'block';
        authTitle.textContent = 'Tài khoản';
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userEmail').textContent = currentUser.email;
    } else {
        // Show login or register form
        authUserInfo.style.display = 'none';
        if (mode === 'register') {
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            authTitle.textContent = 'Đăng ký';
        } else {
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
            authTitle.textContent = 'Đăng nhập';
        }
    }
    
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close auth modal
function closeAuthModal() {
    const authModal = document.getElementById('authModal');
    authModal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset forms
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
}

// Toggle dropdown menu
function toggleUserDropdown() {
    const userDropdown = document.getElementById('userDropdown');
    userDropdown.classList.toggle('active');
}

// Close dropdown when clicking outside
function closeUserDropdown(e) {
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown.classList.contains('active') && !userDropdown.contains(e.target)) {
        userDropdown.classList.remove('active');
    }
}

// Initialize auth functionality
function initAuth() {
    // Auth modal elements
    const authBtn = document.getElementById('authBtn');
    const authModal = document.getElementById('authModal');
    const authOverlay = document.getElementById('authOverlay');
    const authClose = document.getElementById('authClose');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const headerLogoutBtn = document.getElementById('headerLogoutBtn');
    const userDropdownBtn = document.getElementById('userDropdownBtn');
    const viewProfile = document.getElementById('viewProfile');
    const headerUserMenu = document.querySelector('.header-user-menu');
    
    // Only initialize if authBtn exists (page has auth features)
    if (!authBtn || !authModal) return;
    
    // Open auth modal
    authBtn.addEventListener('click', () => openAuthModal('login'));
    
    // Close auth modal
    authClose.addEventListener('click', closeAuthModal);
    authOverlay.addEventListener('click', closeAuthModal);
    
    // Toggle between login/register
    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal('register');
    });
    
    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal('login');
    });
    
    // Handle login form submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        const result = loginUser(email, password);
        
        if (result.success) {
            showToast(result.message);
            closeAuthModal();
            updateAuthUI();
        } else {
            showToast(result.message, 'error');
        }
    });
    
    // Handle register form submit
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const phone = document.getElementById('registerPhone').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        
        // Validate password match
        if (password !== confirmPassword) {
            showToast('Mật khẩu xác nhận không khớp!', 'error');
            return;
        }
        
        // Validate password length
        if (password.length < 6) {
            showToast('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
            return;
        }
        
        const result = registerUser(name, email, phone, password);
        
        if (result.success) {
            showToast(result.message);
            closeAuthModal();
            updateAuthUI();
        } else {
            showToast(result.message, 'error');
        }
    });
    
    // Handle logout buttons
    logoutBtn.addEventListener('click', () => {
        logoutUser();
    });
    
    headerLogoutBtn.addEventListener('click', () => {
        toggleUserDropdown();
        logoutUser();
    });
    
    // Toggle user dropdown (with event stopPropagation)
    userDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleUserDropdown();
    });
    
    // Prevent dropdown menu clicks from closing dropdown
    if (headerUserMenu) {
        headerUserMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    
    // View profile
    viewProfile.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleUserDropdown();
        openAuthModal('profile');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', closeUserDropdown);
    
    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAuthModal();
        }
    });
    
    // Initial UI update
    updateAuthUI();
}

// ============================================
// Initialize Application
// ============================================
function init() {
    // Run initial checks
    handleScroll();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Setup features
    setupSmoothScroll();
    setupKeyboardNavigation();
    setupScrollAnimations();
    setupTouchSupport();
    
    // Product slider
    initProductSlider();
    
    // Config preview tabs
    initConfigPreview();
    
    // Cart functionality
    initCart();
    
    // Auth functionality
    initAuth();
    
    // Performance
    measurePerformance();
    
    // Service Worker
    registerServiceWorker();
    
    // Log initialization
    console.log('mLRS Module Website initialized successfully');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// Utility Functions (for potential external use)
// ============================================
window.mLRSWebsite = {
    smoothScrollTo,
    showToast,
    switchTab,
    scrollToTop,
    closeMobileNav,
    initProductSlider,
    initConfigPreview,
    getCurrentUser,
    updateAuthUI
};
