const sr = ScrollReveal ({
    distance: '95px',  // Corrected string format
    duration: 2600,    
    delay: 450,
    reset: true
});

// Apply animations correctly
sr.reveal('.banner', { delay: 150, origin: 'top' });
sr.reveal('.model', { delay: 100, origin: 'top]' });
sr.reveal('.logo', { delay: 100, origin: 'top' });
sr.reveal('.product', { delay: 50, origin: 'bottom' });
sr.reveal('.shop-content', { delay: 50, origin: 'top' });
sr.reveal('.contact', { delay: 100, origin: 'bottom' });
sr.reveal('.footer', { delay: 50, origin: 'top' });
sr.reveal('.last', { delay: 50, origin: 'bottom' });
sr.reveal('.qr', { delay: 100, origin: 'fade-in' });
sr.reveal('.topf i', { delay: 100, origin: 'bottom' });
sr.reveal('.other', { delay: 100, origin: 'right' });

let menu = document.querySelector('#menu-icon');
let navlist = document.querySelector('.navlist');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navlist.classList.toggle('open');
};

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navlist.classList.remove('open');
};

let cart = [];

function showPopup(productName, productPrice) {
    document.getElementById('popupProductName').innerText = productName;
    document.getElementById('popupProductPrice').innerText = productPrice;
    document.getElementById('popupModal').style.display = 'flex';
}

function closePopup() {
    document.getElementById('popupModal').style.display = 'none';
}

function addToCart() {
    const productName = document.getElementById('popupProductName').innerText;
    const productPrice = parseFloat(document.getElementById('popupProductPrice').innerText);

    if (isNaN(productPrice)) {
        alert("Invalid product price.");
        return;
    }

    cart.push({ productName, productPrice });

    updateCartTotal();
    updateCartItems();
    closePopup();
    console.log('Cart:', cart);
    alert(`${productName} has been added to your cart!`);
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + item.productPrice, 0);
    const cartTotalElement = document.getElementById('cartTotal');
    const cartTotalAmount = document.getElementById('cartTotalAmount');

    cartTotalElement.innerText = `$${total.toFixed(2)}`;
    cartTotalAmount.innerText = total.toFixed(2);
}

function updateCartItems() {
    const cartItemsList = document.getElementById('cartItemsList');
    cartItemsList.innerHTML = '';

    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>
                <p><strong>${item.productName}</strong></p>
                <p>$${item.productPrice.toFixed(2)}</p>
            </div>
            <button onclick="removeItem(${index})">Remove</button>
        `;
        cartItemsList.appendChild(itemElement);
    });
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartTotal();
    updateCartItems();
}

function showCart() {
    document.getElementById('cartModal').style.display = 'flex';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Proceeding to checkout...");
    }
}

