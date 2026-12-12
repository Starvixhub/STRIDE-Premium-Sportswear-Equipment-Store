let cartCount = 0;
let toastTimer;

function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        el.classList.remove('show');
    }, 2200);
}

function addCart(name) {
    cartCount++;

    document.getElementById('cartCount').textContent = cartCount;

    toast(name + ' added to your cart');
}

function like(btn) {
    btn.textContent = btn.textContent === '♡' ? '♥' : '♡';

    btn.style.color = btn.textContent === '♥'
        ? '#e35d5d'
        : '#394035';

    toast(
        btn.textContent === '♥'
            ? 'Added to your wishlist'
            : 'Removed from wishlist'
    );
}

function subscribe() {
    const email = document.getElementById('email');

    if (!email.value || !email.checkValidity()) {
        toast('Please enter a valid email address');
        return;
    }

    toast('Thanks for joining STRIDE!');
    email.value = '';
}
