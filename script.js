const products = [
    { id: 1, name: "RTX 5090 Ti Ultra", category: "GPU", price: 250000, img: "🎮", badge: "NEW" },
    { id: 2, name: "Core i11 X-Series", category: "CPU", price: 85000, img: "📟", badge: "HIT" },
    { id: 3, name: "Neural Link RAM 64GB", category: "RAM", price: 45000, img: "📼", badge: "" },
    { id: 4, name: "Quantum SSD 4TB", category: "SSD", price: 60000, img: "💾", badge: "NEW" },
    { id: 5, name: "Cyber cooling X2", category: "COOL", price: 12000, img: "❄", badge: "" },
    { id: 6, name: "Titanium PSU 1600W", category: "PSU", price: 35000, img: "⚡", badge: "" },
];

let cartItemsCount = 0;
const grid = document.getElementById('catalogGrid');

function renderProducts(data) {
    grid.innerHTML = '';
    data.forEach(item => {
        const liked = JSON.parse(localStorage.getItem('likes') || '[]').includes(item.id);
        const card = `
            <article class="product-card" id="card-${item.id}">
                ${item.badge ? `<div class="badge">${item.badge}</div>` : ''}
                <div class="product-img" style="font-size: 4rem; text-align: center">${item.img}</div>
                <h3>${item.name}</h3>
                <p class="product-price">${item.price.toLocaleString()} ₽</p>
                <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                    <button class="like-btn ${liked ? 'active' : ''}" onclick="toggleLike(${item.id})">❤</button>
                    <button class="action-btn" onclick="openQuickView(${item.id})">Детали</button>
                </div>
                <button class="buy-btn action-btn" onclick="addToCart(${item.id}, event)" style="background: #fff; color: #000;">В корзину</button>
            </article>
        `;
        grid.innerHTML += card;
    });
}

function toggleLike(id) {
    let likes = JSON.parse(localStorage.getItem('likes') || '[]');
    if (likes.includes(id)) {
        likes = likes.filter(l => l !== id);
    } else {
        likes.push(id);
    }
    localStorage.setItem('likes', JSON.stringify(likes));
    applyFilters(); 
}

function openQuickView(id) {
    const product = products.find(p => p.id === id);
    const modal = document.getElementById('quickView');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div style="display:flex; gap:20px; align-items:center;">
            <div style="font-size:5rem;">${product.img}</div>
            <div>
                <h2>${product.name}</h2>
                <p>Категория: ${product.category}</p>
                <p style="color:var(--accent); font-weight:bold; font-size:1.5rem;">${product.price.toLocaleString()} ₽</p>
            </div>
        </div>
        <p style="margin-top:20px; line-height:1.6; color:#aaa;">Это профессиональное устройство линейки CyberCore. Гарантия стабильной работы в экстремальных условиях.</p>
    `;
    modal.style.display = 'block';
}

function addToCart(productId, event) {
    const card = document.getElementById(`card-${productId}`);
    const imgElement = card.querySelector('.product-img');
    const cartIcon = document.querySelector('.cart');
    
    const flyingImg = document.createElement('div');
    flyingImg.textContent = imgElement.textContent;
    flyingImg.classList.add('flying-item');
    
    const rect = imgElement.getBoundingClientRect();
    const cartRect = cartIcon.getBoundingClientRect();
    
    flyingImg.style.left = `${rect.left}px`;
    flyingImg.style.top = `${rect.top}px`;
    document.body.appendChild(flyingImg);
    
    setTimeout(() => {
        flyingImg.style.left = `${cartRect.left + 10}px`;
        flyingImg.style.top = `${cartRect.top + 10}px`;
        flyingImg.style.transform = 'scale(0.2) rotate(360deg)';
        flyingImg.style.opacity = '0';
    }, 10);
    
    setTimeout(() => {
        flyingImg.remove();
        cartItemsCount++;
        document.getElementById('cartCount').textContent = cartItemsCount;
        cartIcon.style.transform = 'scale(1.3)';
        setTimeout(() => cartIcon.style.transform = 'scale(1)', 200);
    }, 800);
}

function applyFilters() {
    let filtered = [...products];
    const search = document.getElementById('searchInput').value.toLowerCase();
    const minP = document.getElementById('minPrice').value;
    const sort = document.getElementById('sortSelect').value;

    if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search));
    if (minP) filtered = filtered.filter(p => p.price >= Number(minP));

    if (sort === 'low') filtered.sort((a,b) => a.price - b.price);
    if (sort === 'high') filtered.sort((a,b) => b.price - a.price);

    renderProducts(filtered);
}

document.getElementById('searchInput').addEventListener('input', applyFilters);
document.getElementById('sortSelect').addEventListener('change', applyFilters);
document.getElementById('resetFilters').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('minPrice').value = '';
    applyFilters();
});

document.querySelector('.close').onclick = () => {
    document.getElementById('quickView').style.display = 'none';
};

renderProducts(products);