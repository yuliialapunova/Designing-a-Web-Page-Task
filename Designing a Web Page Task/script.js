document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.product-card');
    const searchInput = document.getElementById('searchInput');
    const cartCount = document.getElementById('cartCount');
    let count = 0;

    // Filter Logic
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.dataset.category;
            cards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Search Logic
    searchInput.addEventListener('input', (e) => {
        const text = e.target.value.toLowerCase();
        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            if (title.includes(text)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });

    // Cart Logic
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            count++;
            cartCount.innerText = count;
            btn.innerText = 'In Cart';
            btn.disabled = true;
            btn.style.background = '#bdc3c7';
            btn.style.cursor = 'default';
        });
    });
});