const MOCK_DEALS = [
    {
        id: 1,
        title: "애플 아이폰 15 Pro 256GB 내추럴 티타늄 (국내정식발매)",
        brand: "Apple",
        price: 1540000,
        originalPrice: 1700000,
        site: "쿠팡",
        category: "tech",
        imageUrl: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=200",
        timestamp: "5분 전"
    },
    {
        id: 2,
        title: "나이키 에어 포스 1 '07 화이트/화이트 (품절임박)",
        brand: "Nike",
        price: 119000,
        originalPrice: 139000,
        site: "나이키 공홈",
        category: "fashion",
        imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=200",
        timestamp: "12분 전"
    },
    {
        id: 3,
        title: "삼성전자 비스포크 제트 봇 AI 로봇청소기",
        brand: "Samsung",
        price: 890000,
        originalPrice: 1200000,
        site: "G마켓",
        category: "tech",
        imageUrl: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&q=80&w=200",
        timestamp: "25분 전"
    },
    {
        id: 4,
        title: "[특가] 삼다수 2L x 12병 (무료배송)",
        brand: "삼다수",
        price: 12500,
        originalPrice: 15000,
        site: "네이버스토어",
        category: "living",
        imageUrl: "https://images.unsplash.com/photo-1560067174-c5a3a8f37060?auto=format&fit=crop&q=80&w=200",
        timestamp: "40분 전"
    },
    {
        id: 5,
        title: "메종 키츠네 폭스 헤드 패치 가디건 (네이비)",
        brand: "Maison Kitsune",
        price: 245000,
        originalPrice: 420000,
        site: "파페치",
        category: "fashion",
        imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=200",
        timestamp: "1시간 전"
    },
    {
        id: 6,
        title: "닥터지 레드 블레미쉬 클리어 수딩 크림 70ml 1+1",
        brand: "Dr.G",
        price: 28900,
        originalPrice: 56000,
        site: "올리브영",
        category: "beauty",
        imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=200",
        timestamp: "2시간 전"
    },
    {
        id: 7,
        title: "LG전자 스탠바이미 27ART10AKPL",
        brand: "LG",
        price: 940000,
        originalPrice: 1100000,
        site: "11번가",
        category: "tech",
        imageUrl: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200",
        timestamp: "3시간 전"
    },
    {
        id: 8,
        title: "아디다스 삼바 OG 화이트 블랙",
        brand: "Adidas",
        price: 139000,
        originalPrice: 139000,
        site: "KREAM",
        category: "fashion",
        imageUrl: "https://images.unsplash.com/photo-1636138332159-0520bc3b2399?auto=format&fit=crop&q=80&w=200",
        timestamp: "4시간 전"
    }
];

const categoryMap = {
    all: "실시간 인기 핫딜",
    fashion: "패션 핫딜",
    tech: "테크/가전 핫딜",
    living: "생활/식품 핫딜",
    beauty: "뷰티 핫딜"
};

let currentCategory = 'all';
let searchQuery = '';

function renderDeals() {
    const dealList = document.getElementById('dealList');
    const filteredDeals = MOCK_DEALS.filter(deal => {
        const matchesCategory = currentCategory === 'all' || deal.category === currentCategory;
        const matchesSearch = deal.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             deal.brand.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredDeals.length === 0) {
        dealList.innerHTML = '<div class="no-results">검색 결과가 없습니다.</div>';
        return;
    }

    dealList.innerHTML = filteredDeals.map(deal => {
        const discountRate = Math.round((1 - deal.price / deal.originalPrice) * 100);
        return `
            <div class="deal-item">
                <div class="deal-thumb">
                    <img src="${deal.imageUrl}" alt="${deal.title}" loading="lazy">
                </div>
                <div class="deal-info">
                    <div class="deal-badge-row">
                        <span class="badge badge-site">${deal.site}</span>
                        <span class="badge badge-category">${categoryMap[deal.category].split(' ')[0]}</span>
                    </div>
                    <h3 class="deal-title">${deal.title}</h3>
                    <div class="deal-price-row">
                        ${discountRate > 0 ? `<span class="discount-rate">${discountRate}%</span>` : ''}
                        <span class="current-price">${deal.price.toLocaleString()}원</span>
                        ${deal.price < deal.originalPrice ? `<span class="original-price">${deal.originalPrice.toLocaleString()}원</span>` : ''}
                    </div>
                    <div class="deal-meta">
                        <span>${deal.timestamp}</span> • <span>추천 12</span> • <span>댓글 5</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Event Listeners
document.getElementById('categoryTabs').addEventListener('click', (e) => {
    if (e.target.classList.contains('category-tab')) {
        // UI Update
        document.querySelectorAll('.category-tab').forEach(tab => tab.classList.remove('active'));
        e.target.classList.add('active');

        // State Update
        currentCategory = e.target.dataset.category;
        document.getElementById('currentCategoryTitle').textContent = categoryMap[currentCategory];
        
        renderDeals();
    }
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderDeals();
});

// Initial Render
window.addEventListener('DOMContentLoaded', () => {
    renderDeals();
});
