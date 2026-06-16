// アニメーション on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// セクションの要素を監視
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section, .hero');
    sections.forEach(section => {
        observer.observe(section);
    });

    // ナビゲーションリンクのアクティブ状態
    setupNavigationListener();

    // ロゴクリックでトップに戻る
    setupLogoScrollTop();

    // ナビゲーションメニューを開閉
    setupNavbarMenu();

    // フッターメニューを開閉
    setupFooterMenu();

    // 趣味カードのクリックイベント
    setupHobbyCardListeners();

    // ミニ料理カードのクリックイベント
    setupMiniCuisineListeners();

    // スムーズスクロール
    setupSmoothScroll();

    // 画像スライダー
    setupSliders();

    // 初回表示でスポットライト効果を適用
    applySpotlightEffect();
});

// ナビゲーションのアクティブ状態を更新
function setupNavigationListener() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const updateActiveNav = () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.backgroundColor = 'transparent';
            if (link.getAttribute('href').slice(1) === currentSection) {
                link.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
}

// 趣味カードのインタラクション
function setupHobbyCardListeners() {
    const hobbyCards = document.querySelectorAll('.hobby-card');

    hobbyCards.forEach(card => {
        card.addEventListener('click', () => {
            const hobby = card.getAttribute('data-hobby');
            showNotification(`${hobby}が選択されました！`);
        });

        card.addEventListener('mouseenter', (e) => {
            const icon = card.querySelector('.hobby-icon');
            if (icon) icon.style.transform = 'scale(1.2) rotate(10deg)';
        });

        card.addEventListener('mouseleave', (e) => {
            const icon = card.querySelector('.hobby-icon');
            if (icon) icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// ミニ料理カードのクリックイベント
function setupMiniCuisineListeners() {
    const cuisineCards = document.querySelectorAll('.mini-cuisine-card');
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('image-modal-img');
    const modalClose = document.getElementById('image-modal-close');
    const modalBackdrop = document.getElementById('image-modal-backdrop');

    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        modalImg.src = '';
    };

    cuisineCards.forEach(card => {
        const imageUrl = card.dataset.image;

        card.addEventListener('click', () => {
            if (!imageUrl) return;
            modalImg.src = imageUrl;
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
        });

        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-6px)';
            card.style.boxShadow = '0 20px 35px rgba(0, 0, 0, 0.18)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'var(--shadow)';
        });
    });

    modalClose?.addEventListener('click', closeModal);
    modalBackdrop?.addEventListener('click', closeModal);

    modal.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

function setupLogoScrollTop() {
    const logo = document.querySelector('.logo');
    if (!logo) return;

    logo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function setupFooterMenu() {
    const footerToggle = document.querySelector('.footer-toggle');
    const footerLinks = document.querySelector('.footer-links');

    if (!footerToggle || !footerLinks) return;

    footerToggle.addEventListener('click', () => {
        footerLinks.classList.toggle('footer-links-open');
        const opened = footerLinks.classList.contains('footer-links-open');
        footerToggle.setAttribute('aria-expanded', opened.toString());
    });

    footerLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                footerLinks.classList.remove('footer-links-open');
                footerToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

function setupNavbarMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!navToggle || !navLinks) return;

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('nav-links-open');
        const opened = navLinks.classList.contains('nav-links-open');
        navToggle.setAttribute('aria-expanded', opened.toString());
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-links-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// スムーズスクロール
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 画像スライダーのセットアップ
function setupSliders() {
    const sliders = document.querySelectorAll('.travel-slider, .about-slider');

    sliders.forEach(slider => {
        const track = slider.querySelector('.slider-track');
        const originalSlides = Array.from(slider.querySelectorAll('.slide'));
        const prevBtn = slider.querySelector('.slider-button.prev');
        const nextBtn = slider.querySelector('.slider-button.next');

        if (!track || originalSlides.length === 0) return;

        let currentIndex = 1;
        let isTransitioning = false;
        if (originalSlides.length > 1) {
            const firstClone = originalSlides[0].cloneNode(true);
            const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);
            track.appendChild(firstClone);
            track.insertBefore(lastClone, originalSlides[0]);
        }

        const slides = Array.from(slider.querySelectorAll('.slide'));
        const totalSlides = slides.length;

        const updateSlider = (useTransition = true) => {
            track.style.transition = useTransition ? 'transform 0.6s ease' : 'none';
            const offset = -currentIndex * 100;
            track.style.transform = `translateX(${offset}%)`;
        };

        track.addEventListener('transitionend', () => {
            if (originalSlides.length <= 1) return;
            if (currentIndex === 0) {
                currentIndex = totalSlides - 2;
                updateSlider(false);
            } else if (currentIndex === totalSlides - 1) {
                currentIndex = 1;
                updateSlider(false);
            }
            isTransitioning = false;
        });

        const moveTo = (index) => {
            if (isTransitioning) return;
            isTransitioning = true;
            currentIndex = index;
            updateSlider(true);
        };

        prevBtn?.addEventListener('click', () => {
            moveTo(currentIndex - 1);
        });

        nextBtn?.addEventListener('click', () => {
            moveTo(currentIndex + 1);
        });

        slider.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                moveTo(currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                moveTo(currentIndex + 1);
            }
        });

        if (prevBtn || nextBtn) {
            slider.setAttribute('tabindex', '0');
        }

        updateSlider(false);
        setInterval(() => {
            if (originalSlides.length <= 1 || isTransitioning) return;
            moveTo(currentIndex + 1);
        }, 5000);
    });
}

// 通知を表示する関数
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #e74c3c, #3498db);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ページ読み込み時のアニメーション
window.addEventListener('load', () => {
    // すべてのカードに段階的なアニメーションを追加
    const cards = document.querySelectorAll('.hobby-card, .dream-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeIn 0.6s ease ${index * 0.1}s forwards`;
    });
});

// マウスムーブエフェクト
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// タイトルのアニメーション
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.addEventListener('mouseenter', () => {
            heroTitle.style.transform = 'scale(1.05)';
        });
        heroTitle.addEventListener('mouseleave', () => {
            heroTitle.style.transform = 'scale(1)';
        });
    }
});

// スタイルの追加（アニメーション用）
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .hobby-card {
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    .hobby-icon {
        transition: transform 0.3s ease;
        display: inline-block;
    }

    .hero-title {
        transition: transform 0.3s ease;
    }

    .attraction-item, .cuisine-item {
        transition: all 0.3s ease;
    }

    .dream-card {
        transition: all 0.3s ease;
    }
`;

document.head.appendChild(style);

// パフォーマンス最適化：Intersection Observer for lazy loading
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '1';
            observer.unobserve(img);
        }
    });
}, {
    threshold: 0.1
});

// スクロール位置の追跡 - スポットライト効果
window.addEventListener('scroll', () => {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    // 背景色の段階的な変更（オプション）
    if (scrollPercentage > 50) {
        document.body.style.backgroundColor = '#f0f4f8';
    } else {
        document.body.style.backgroundColor = '#f8f9fa';
    }
    
    // スポットライト効果
    applySpotlightEffect();
});

// スポットライト効果を適用する関数
function applySpotlightEffect() {
    const sections = document.querySelectorAll('.section, .hero');
    const viewportCenter = window.innerHeight / 2;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionHeight = section.offsetHeight;
        const sectionCenter = sectionTop + sectionHeight / 2;
        
        // セクションの中心とビューポート中心の距離を計算
        const distance = Math.abs(sectionCenter - viewportCenter);
        const maxDistance = window.innerHeight;
        
        // 距離に基づいて不透明度を計算（0-1）
        let opacity = 1 - (distance / maxDistance);
        opacity = Math.max(0.3, Math.min(1, opacity)); // 0.3-1の範囲に制限
        
        // フィルター効果を適用
        if (distance < viewportCenter) {
            // 中心に近いセクションは明るく
            section.style.opacity = 0.3 + opacity * 0.7;
            section.style.filter = `brightness(${1 + (opacity - 0.5) * 0.3})`;
        } else {
            // 中心から遠いセクションは暗く
            section.style.opacity = 0.4 + opacity * 0.5;
            section.style.filter = `brightness(${0.8 + opacity * 0.2})`;
        }
        
        // トランジション追加
        section.style.transition = 'all 0.3s ease';
    });
}

// キーボード操作対応
document.addEventListener('keydown', (e) => {
    // 数字キーで各セクションに移動
    const sectionMap = {
        '1': '#about',
        '2': '#hobbies',
        '3': '#hometown',
        '4': '#dreams'
    };

    if (sectionMap[e.key]) {
        const target = document.querySelector(sectionMap[e.key]);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            showNotification(`セクション${e.key}に移動しました`);
        }
    }
});

// ページが完全に読み込まれたら実行
window.addEventListener('load', () => {
    // ローディングアニメーションの完了
    document.body.style.opacity = '1';
});

// 初期スタイル
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.3s ease';

// DOMContentLoadedで不透明度を1に設定
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
});
