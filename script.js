document.addEventListener('DOMContentLoaded', function() {
    const themeBtn = document.getElementById('themeBtn');
    const productsDiv = document.getElementById('products');
    
    // Товары
    const products = [
        { name: "Бурятский дэгэл", price: 15000 },
        { name: "Бурятская шапка", price: 2500 },
        { name: "Пояс", price: 3500 }
    ];
    
    // Отрисовка товаров
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <h3>${product.name}</h3>
            <p>Цена: ${product.price} руб.</p>
            <button onclick="buyProduct('${product.name}')">Купить</button>
        `;
        productsDiv.appendChild(productDiv);
    });
    
    // Смена темы
    themeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark');
        document.body.classList.toggle('light');
        this.textContent = document.body.classList.contains('dark') 
            ? 'Светлая тема' 
            : 'Тёмная тема';
    });
});

function buyProduct(name) {
    alert(`Вы купили: ${name}`);
}
