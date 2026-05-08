// ====== LUXE Ecommerce — main.js ======

// Auto-dismiss flash messages
document.querySelectorAll('.flash').forEach(flash => {
  setTimeout(() => flash.style.display = 'none', 4000);
  flash.querySelector('.flash-close')?.addEventListener('click', () => flash.style.display = 'none');
});

// AJAX Add to Cart
document.querySelectorAll('.add-to-cart-form').forEach(form => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-add-cart');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Added!';
    btn.style.background = 'var(--success)';
    btn.style.color = '#0a2a14';

    try {
      const res = await fetch('/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'X-Requested-With': 'XMLHttpRequest'
        },
        body: new URLSearchParams(new FormData(form))
      });
      const data = await res.json();

      if (data.success) {
        // Update cart badge
        const badge = document.querySelector('.cart-badge');
        if (badge) {
          badge.textContent = data.cartCount;
        } else {
          const cartBtn = document.querySelector('.cart-btn');
          if (cartBtn) {
            const span = document.createElement('span');
            span.className = 'cart-badge';
            span.textContent = data.cartCount;
            cartBtn.appendChild(span);
          }
        }
        showToast(data.message || 'Added to cart!', 'success');
      }
    } catch (err) {
      console.error(err);
    }

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.style.color = '';
    }, 1800);
  });
});

// Toast notification
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem; z-index: 9999;
    background: ${type === 'success' ? 'var(--success)' : 'var(--error)'};
    color: ${type === 'success' ? '#0a2a14' : '#fff'};
    padding: 12px 20px; border-radius: 4px;
    font-size: 13px; font-weight: 500;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    animation: slideUp 0.3s ease;
  `;

  const style = document.createElement('style');
  style.textContent = '@keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }';
  document.head.appendChild(style);

  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = '0.3s'; setTimeout(() => toast.remove(), 300); }, 2500);
}

// Active nav link highlight
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPath) {
    link.style.color = 'var(--accent)';
  }
});
