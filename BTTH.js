const products = [
        { id: 1, name: "Bánh Chưng Tranh Khúc", price: 150000, img: "https://vcdn1-dulich.vnecdn.net/2021/01/29/banh-chung-8373-1611913149.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=4G-1YxGatK7Sg1GofVw0Lg" },
        { id: 2, name: "Giò Lụa Ước Lễ", price: 180000, img: "https://bio-farm.com.vn/images/products/2020/12/11/original/gio-lua-uoc-le_1607671850.jpg" },
        { id: 3, name: "Cành Đào Nhật Tân", price: 500000, img: "https://image.vtcnews.vn/files/f1/2023/01/05/canh-dao-dep-1-11494676.jpg" },
        { id: 4, name: "Mứt Tết Thập Cẩm", price: 120000, img: "https://cdn.tgdd.vn/Files/2021/01/18/1320857/cach-lam-mut-tet-thap-cam-du-vi-ngay-tet-don-gian-tai-nha-202101180940384877.jpg" },
        { id: 5, name: "Lì Xì May Mắn", price: 20000, img: "https://bizweb.dktcdn.net/100/364/535/products/lixi-2024-1.jpg?v=1701314050847" },
        { id: 6, name: "Dưa Hấu Khắc Chữ", price: 60000, img: "https://anh.24h.com.vn/upload/1-2019/images/2019-01-28/1548671607-832-dua-hau-khac-chu-phuc-loc-tho-xu-huong-choi-tet-hot-nhat-2019-dua-hau-khac-chu-1-1548651811-width600height450.jpg" }
    ];
    let total = 0;
    const productContainer = document.getElementById('product-container');
    const cartList = document.getElementById('cart-list');
    const totalPriceDisplay = document.getElementById('total-price');
    function renderProducts() {
        products.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p class="price">${p.price.toLocaleString('vi-VN')} đ</p>
                <button class="add-btn" data-id="${p.id}">Thêm vào giỏ</button>
            `;
            productContainer.appendChild(card);
        });
    }
    productContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-btn')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            const product = products.find(p => p.id === id);
            
            if (product) {
                addToCart(product);
            }
        }
    });
    function addToCart(product) {
        const emptyMsg = document.querySelector('.empty-msg');
        if (emptyMsg) {
            emptyMsg.remove();
        }
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${product.name}</span>
            <strong>${product.price.toLocaleString('vi-VN')} đ</strong>
        `;
        cartList.appendChild(li);
        total += product.price;
        totalPriceDisplay.innerText = total.toLocaleString('vi-VN');
    }
    renderProducts();