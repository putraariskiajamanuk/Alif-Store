const body = document.querySelector("body"),
     sidebar = body.querySelector(".sidebar"),
        toggle = body.querySelector(".toggle"),
        searchBtn = body.querySelector(".search-box"),
        modeSwitch = body.querySelector(".switch"),
        modeText = body.querySelector(".mode-text"),
        switchElement = body.querySelector(".switch");

        toggle.addEventListener("click" , () =>{
    sidebar.classList.toggle("close");
    if(sidebar.classList.contains("close")){
        toggle.classList.replace("bx-chevron-left", "bx-chevron-right");
    }else{
        toggle.classList.replace("bx-chevron-right", "bx-chevron-left");
    }
});

searchBtn.addEventListener("click" , () =>{
    sidebar.classList.remove("close");
});
modeSwitch.addEventListener("click" , () =>{
    body.classList.toggle("dark");
    switchElement.classList.toggle("active");
    CaretPosition.setStart(switchElement, 0);

    if(body.classList.contains("dark")){
        modeText.innerText = "Light mode";

    }else{
        modeText.innerText = "Dark mode";
    }
});

// logika untuk card product//
let cartCount = 0;
        let cartItems = [];

        function toggleWishlist(btn) {
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            
            if (btn.classList.contains('active')) {
                icon.classList.remove('bx-heart');
                icon.classList.add('bxs-heart');
                showToast('Added to wishlist!', 'Product has been added to your wishlist ❤️');
            } else {
                icon.classList.remove('bxs-heart');
                icon.classList.add('bx-heart');
                showToast('Removed from wishlist', 'Product removed from your wishlist');
            }
        }

        function addToCart(btn) {
            const card = btn.closest('.product-card');
            const title = card.querySelector('.product-title').textContent;
            const price = card.querySelector('.current-price').textContent;
            const image = card.querySelector('.product-image img').src;
            const productId = card.getAttribute('data-id');
            
            // buat flying product
            createFlyingProduct(card, image);
            
            // Update cart count
            cartCount++;
            updateCartBadge();
            
            // Add to cart array
            cartItems.push({
                id: productId,
                title: title,
                price: price,
                image: image
            });
            
            // Button feedback
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="bx bx-check"></i> Added!';
            btn.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
            btn.disabled = true;
            
            // Show toast notification
            showToast(`Prodk beehasil di beli 🎉 (${title}) TUNGGU PAKET MU DI RUMAH DENGAN AMAN.`, '');
            
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                btn.disabled = false;
            }, 2000);
        }

        function createFlyingProduct(card, imageSrc) {
            const cardRect = card.getBoundingClientRect();
            const cartIcon = document.getElementById('cartIcon');
            const cartRect = cartIcon.getBoundingClientRect();
            
            // Create flying element
            const flyingDiv = document.createElement('div');
            flyingDiv.className = 'flying-product';
            flyingDiv.innerHTML = `<img src="${imageSrc}" alt="product">`;
            
            // Position at product card
            flyingDiv.style.left = cardRect.left + cardRect.width / 2 - 50 + 'px';
            flyingDiv.style.top = cardRect.top + cardRect.height / 2 - 50 + 'px';
            
            // Calculate distance to cart
            const deltaX = cartRect.left - cardRect.left;
            const deltaY = cartRect.top - cardRect.top;
            
            flyingDiv.style.setProperty('--x', deltaX + 'px');
            flyingDiv.style.setProperty('--y', deltaY + 'px');
            
            document.body.appendChild(flyingDiv);
            
            // Animate cart icon
            setTimeout(() => {
                cartIcon.classList.add('bounce');
            }, 600);
            
            setTimeout(() => {
                cartIcon.classList.remove('bounce');
            }, 1200);
            
            // Remove flying element
            setTimeout(() => {
                flyingDiv.remove();
            }, 800);
        }

// function untuk update cart badge
function updateCartBadge() {
    console.log('updateCartBadge called, cartCount:', cartCount);
    const badge = document.getElementById('cartBadge');
    console.log('badge element:', badge);
    
    if (badge) {
        // Update angka
        badge.textContent = cartCount;
        
        if (cartCount > 0) {
            // Cek apakah ini pertama kali badge muncul
            const isFirstAppear = !badge.classList.contains('show');
            
            // Tampilkan badge
            badge.classList.add('show');
            
            // Tambahkan animasi khusus untuk pertama kali
            if (isFirstAppear) {
                badge.classList.add('first-appear');
                setTimeout(() => {
                    badge.classList.remove('first-appear');
                }, 500);
            }
            
            // Reset animasi pulse
            badge.style.animation = 'none';
            setTimeout(() => {
                badge.style.animation = '';
            }, 10);
            
            console.log('✅ Badge is now VISIBLE with count:', cartCount);
        } else {
            // Sembunyikan badge dengan animasi
            badge.style.animation = 'badgeDisappear 0.3s ease forwards';
            setTimeout(() => {
                badge.classList.remove('show');
                badge.style.animation = '';
            }, 300);
            console.log('Badge hidden');
        }
    } else {
        console.error('❌ Badge element NOT FOUND! Check HTML structure');
    }
}

// animasi untuk hilangkan badge
const style = document.createElement('style');
style.textContent = `
    @keyframes badgeDisappear {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(0) rotate(180deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

        function showToast(title, message) {
            // Remove existing toast if any
            const existingToast = document.querySelector('.toast-notification');
            if (existingToast) {
                existingToast.remove();
            }
            
            const toast = document.createElement('div');
            toast.className = 'toast-notification';
            toast.innerHTML = `
                <div class="toast-icon">
                    <i class='bx bx-check'></i>
                </div>
                <div class="toast-content">
                    <div class="toast-title">${title}</div>
                    <div class="toast-message">${message}</div>
                </div>
                <button class="toast-close" onclick="closeToast(this)">
                    <i class='bx bx-x'></i>
                </button>
            `;
            
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.classList.add('hide');
                setTimeout(() => toast.remove(), 400);
            }, 3500);
        }

        function closeToast(btn) {
            const toast = btn.closest('.toast-notification');
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 400);
        }

        function viewCart() {
            if (cartCount === 0) {
                showToast('Cart is empty', 'product berhasil di beli!');
            } else {
                showToast('Cart Items', `You have ${cartCount} item(s) in your cart`);
                console.log('Cart Items:', cartItems);
            }
        }

function quickView(btn) {
    // Ambil data produk dari card
    const card = btn.closest('.product-card');
    const title = card.querySelector('.product-title').textContent;
    const price = card.querySelector('.current-price').textContent;
    const image = card.querySelector('.product-image img').src;
    const productId = card.getAttribute('data-id');
    
    // Create flying product animation ke icon keranjang di sidebar
    const cartIconSidebar = document.getElementById('cartIcon');
    createFlyingProductToSidebar(card, image, cartIconSidebar);
    
    // Update cart count
    cartCount++;
    updateCartBadge();
    
    // Add to cart array
    cartItems.push({
        id: productId,
        title: title,
        price: price,
        image: image
    });
    
    // Show notification
    showToast('Produck berhasil masuk keranjang 🎉', `"${title}" Mau di Chek out?🎉".`);
    
    // Notification browser (optional)
    if (Notification.permission === 'granted') {
        new Notification('Product berhasil di beli 🎉', {
            body: `"${title}" tunggu paket mu".`,
            icon: image
        });
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                new Notification('Product berhasil di beli 🎉', {
                    body: `"${title}" tunggu paket mu."`,
                    icon: image
                });
            }
        });
    }
}

// Function untuk animasi produk slebeww//
function createFlyingProductToSidebar(card, imageSrc, targetIcon) {
    const cardRect = card.getBoundingClientRect();
    const iconRect = targetIcon.getBoundingClientRect();
    
    // Create flying element
    const flyingDiv = document.createElement('div');
    flyingDiv.className = 'flying-product';
    flyingDiv.innerHTML = `<img src="${imageSrc}" alt="product">`;
    
    // Position at product card
    flyingDiv.style.position = 'fixed';
    flyingDiv.style.left = cardRect.left + cardRect.width / 2 - 50 + 'px';
    flyingDiv.style.top = cardRect.top + cardRect.height / 2 - 50 + 'px';
    flyingDiv.style.zIndex = '9999';
    
    // Calculate distance to cart icon in sidebar
    const deltaX = iconRect.left - cardRect.left - cardRect.width / 2 + 25;
    const deltaY = iconRect.top - cardRect.top - cardRect.height / 2 + 25;
    
    flyingDiv.style.setProperty('--x', deltaX + 'px');
    flyingDiv.style.setProperty('--y', deltaY + 'px');
    
    document.body.appendChild(flyingDiv);
    
    // Animate cart icon dengan bounce effect
    setTimeout(() => {
        targetIcon.style.animation = 'cartBounce 0.6s ease';
    }, 600);
    
    setTimeout(() => {
        targetIcon.style.animation = '';
    }, 1200);
    
    // Remove flying element
    setTimeout(() => {
        flyingDiv.remove();
    }, 800);
}


// Floating animation for product cards
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    // Add floating effect on mouse enter or touch start
    card.addEventListener('mouseenter', () => {
        card.classList.add('floating');
    });

    card.addEventListener('touchstart', () => {
        card.classList.add('floating');
    });

    // Remove floating effect on mouse leave or touch end
    card.addEventListener('mouseleave', () => {
        card.classList.remove('floating');
    });

    card.addEventListener('touchend', () => {
        card.classList.remove('floating');
    });
});


// ====== revenue overview ====== //