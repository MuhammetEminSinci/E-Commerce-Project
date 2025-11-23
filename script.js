// 1. Ürün Verisi (Veritabanı Simülasyonu)
        const products = [
            {
                id: 1,
                name: "Sony WH-1000XM5",
                price: 9500,
                img: "assets/images/sony-headphones.jpg"
            },
            {
                id: 2,
                name: "Apple Watch Ultra",
                price: 24999,
                img: "assets/images/apple-watch.jpg"
            },
            {
                id: 3,
                name: "MacBook Pro M3",
                price: 72000,
                img: "assets/images/apple-mac.jpg"
            },
            {
                id: 4,
                name: "Leica M11 Camera",
                price: 125000,
                img: "assets/images/camera.jpg"
            },
            {
                id: 5,
                name: "PlayStation 5 Pro",
                price: 28000,
                img: "assets/images/ps.jpg"
            },
            {
                id: 6,
                name: "DJI Mavic 3 Drone",
                price: 55000,
                img: "assets/images/drone.jpg"
            }
        ];

        // 2. Değişkenler
        const gridTarget = document.getElementById('grid-target');
        const cartBadge = document.getElementById('cart-count');
        let cartTotal = 0;

        // 3. Para Birimi Formatı (TL)
        const formatTR = (price) => {
            return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(price);
        };

        // 4. Sayfayı Yükle
        function renderProducts() {
            let htmlContent = "";
            
            products.forEach(product => {
                htmlContent += `
                    <article class="card">
                        <div class="card-img-box">
                            <img src="${product.img}" alt="${product.name}" loading="lazy">
                        </div>
                        <div class="card-info">
                            <h3 class="card-title">${product.name}</h3>
                            <span class="card-price">${formatTR(product.price)}</span>
                            <button class="btn-add" onclick="addToCart(this)">Sepete Ekle</button>
                        </div>
                    </article>
                `;
            });

            gridTarget.innerHTML = htmlContent;
        }

        // 5. Sepet Fonksiyonu
        function addToCart(btnElement) {
            cartTotal++;
            cartBadge.textContent = cartTotal;
            
            // Görsel Efekt
            let originalText = btnElement.innerText;
            btnElement.innerText = "Eklendi ✓";
            btnElement.style.background = "#fff";
            btnElement.style.color = "#000";

            setTimeout(() => {
                btnElement.innerText = originalText;
                btnElement.style.background = "transparent";
                btnElement.style.color = "#fff";
            }, 1000);
        }

        // Başlat
        document.addEventListener('DOMContentLoaded', renderProducts);