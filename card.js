// Add to Cart functionality
function addToCart(productName) {
    const btn = event.target.closest('.add-to-cart-btn');
    
    // Visual feedback
    const originalText = btn.innerHTML;
    btn.innerHTML = '✓ Added to Cart';
    btn.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
    
    // Reset button after 2 seconds
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
    
    // Show console message
    console.log(`${productName} has been added to cart!`);
    
    // You can add more functionality here like:
    // - Send to backend
    // - Update cart counter
    // - Show notifications
}

// Optional: Add event listeners for additional interactivity
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Prevent action if clicking the button
            if (e.target.closest('.add-to-cart-btn')) {
                return;
            }
            // You can add logic to navigate to product details
            console.log('Product card clicked');
        });
    });
});
