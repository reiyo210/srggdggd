// ==========================================
// 1. データ定義（実在する2026年ツアー情報）
// ==========================================
const newsData = [
    { date: "2026.06.16", title: "【新コンテンツ】アプリに「listening party」が登場！", url: "https://backnumber.info/" },
    { date: "2026.06.13", title: "『Grateful Yesterdays Tour 2026』日産スタジアム公演のスタッフレポートを公開！", url: "https://backnumber.info/" },
    { date: "2026.06.12", title: "“Grateful Yesterdays Tour 2026” ツアーグッズ再販決定！", url: "https://backnumber.info/" }
];

const popularData = [
    { title: "水平線", youtubeId: "iqEr3P78fz8", localImg: "img/suihei.jpg" },
    { title: "高嶺の花子さん", youtubeId: "SII-S-zCg-c", localImg: "img/takane.jpg" },
    { title: "クリスマスソング", youtubeId: "7zBeQezaz4U", localImg: "img/kurisu.jpg" },
    { title: "ハッピーエンド", youtubeId: "T8y_RsF4TSw", localImg: "img/happy.jpg" },
    { title: "瞬き", youtubeId: "KuoHHjGRs4c", localImg: "img/mabataki.jpg" }, 
    { title: "怪獣のサイズ", youtubeId: "pVVqODzyujA", localImg: "img/kaijuu.jpg" }
];

const videoData = [
    { title: "back number - 水平線", youtubeId: "iqEr3P78fz8", localImg: "img/suihei.jpg" },
    { title: "back number - 高嶺の花子さん", youtubeId: "SII-S-zCg-c", localImg: "img/takane.jpg" }
];

const scheduleData = [
    { date: "2026.05.16", title: "静岡エコパスタジアム", mapUrl: "https://backnumber.info/" },
    { date: "2026.05.23", title: "ヤンマースタジアム長居 (大阪)", mapUrl: "https://backnumber.info/" },
    { date: "2026.06.13", title: "日産スタジアム (神奈川)", mapUrl: "https://backnumber.info/" },
    { date: "2026.06.27", title: "熊本えがお健康スタジアム", mapUrl: "https://backnumber.info/" },
    { date: "2026.08.22", title: "台北アリーナ (海外公演)", mapUrl: "https://backnumber.info/" },
    { date: "2026.09.12", title: "ソウル KINTEX Hall 9 (海外公演)", mapUrl: "https://backnumber.info/" }
];

// ==========================================
// 2. メイン処理（DOM生成とイベント設定）
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    
    // --- ニュースの描画 ---
    const newsContainer = document.getElementById('news-list');
    if (newsContainer) {
        newsData.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-item';
            li.innerHTML = '<div class="list-date">' + item.date + '</div><div class="list-title"><a href="' + item.url + '" target="_blank" rel="noopener noreferrer">' + item.title + '</a></div>';
            newsContainer.appendChild(li);
        });
    }

    // --- スケジュールの描画 ---
    const scheduleContainer = document.getElementById('schedule-list');
    if (scheduleContainer) {
        scheduleData.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-item';
            li.innerHTML = '<div class="list-date">' + item.date + '</div><div class="list-title"><a href="' + item.mapUrl + '" target="_blank" rel="noopener noreferrer">📍 ' + item.title + '</a></div>';
            scheduleContainer.appendChild(li);
        });
    }

    // 🔒【バグ完全修正】確実にYouTube動画ページへジャンプさせる処理
    const openVideoWindow = (youtubeId) => {
        var videoUrl = 'https://youtu.be/' + youtubeId;
        window.open(videoUrl, '_blank');
    };

    // --- ビデオセクションの描画 ---
    const videoContainer = document.getElementById('video-grid');
    if (videoContainer) {
        videoData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'video-card';
            
            var videoHtml = '';
            videoHtml += '<div class="video-wrapper">';
            videoHtml += '  <a href="#" class="js-video-trigger" data-id="' + item.youtubeId + '">';
            videoHtml += '    <img src="' + item.localImg + '" alt="' + item.title + '">';
            videoHtml += '  </a>';
            videoHtml += '</div>';
            videoHtml += '<div class="video-title">' + item.title + '</div>';
            
            card.innerHTML = videoHtml;
            
            card.querySelector('.js-video-trigger').addEventListener('click', (e) => {
                e.preventDefault();
                openVideoWindow(item.youtubeId);
            });
            
            videoContainer.appendChild(card);
        });
    }

    // --- 人気曲スライドショーの生成 ＆ 無限ループ ---
    const sliderTrack = document.getElementById('slider-track');
    if (sliderTrack) {
        popularData.forEach(item => {
            const slide = document.createElement('div');
            slide.className = 'slide-item';
            
            var slideHtml = '';
            slideHtml += '<a href="#" class="js-video-trigger" data-id="' + item.youtubeId + '">';
            slideHtml += '  <img src="' + item.localImg + '" alt="' + item.title + '">';
            slideHtml += '  <div class="slide-title">' + item.title + '</div>';
            slideHtml += '</a>';
            
            slide.innerHTML = slideHtml;
            
            slide.querySelector('.js-video-trigger').addEventListener('click', (e) => {
                e.preventDefault();
                openVideoWindow(item.youtubeId);
            });
            
            sliderTrack.appendChild(slide);
        });

        const originalSlides = Array.from(sliderTrack.children);
        originalSlides.forEach(slide => {
            const clone = slide.cloneNode(true);
            const youtubeId = clone.querySelector('.js-video-trigger').getAttribute('data-id');
            
            clone.querySelector('.js-video-trigger').addEventListener('click', (e) => {
                e.preventDefault();
                openVideoWindow(youtubeId);
            });
            sliderTrack.appendChild(clone);
        });

        let currentIndex = 0;
        let isTransitioning = false;

        setInterval(() => {
            if (isTransitioning) return;
            const firstSlide = originalSlides[0]; // 先頭の要素を正しく指定
            if (!firstSlide) return;
            
            const slideWidth = firstSlide.getBoundingClientRect().width + 20; 

            currentIndex++;
            isTransitioning = true;
            sliderTrack.style.transition = "transform 0.5s ease-in-out";
            sliderTrack.style.transform = "translateX(-" + (currentIndex * slideWidth) + "px)";
        }, 4000);

        sliderTrack.addEventListener('transitionend', () => {
            isTransitioning = false;
            if (currentIndex === popularData.length) {
                sliderTrack.style.transition = "none";
                currentIndex = 0;
                sliderTrack.style.transform = "translateX(0)";
            }
        });
    }

    // --- ハンバーガーメニューの制御 ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);

    if (menuToggle && navMenu) {
        const toggleMenu = () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflowY = navMenu.classList.contains('active') ? 'hidden' : '';
        };

        const closeMenu = () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflowY = '';
        };

        menuToggle.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', closeMenu);
        navLinks.forEach(link => link.addEventListener('click', closeMenu));
    }

    // --- 画面内スクロール連動フワッと表示 ---
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -100px 0px', threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));

    // --- メインビジュアルのパララックス ---
    const heroContainer = document.querySelector('.hero-video-container');
    if (heroContainer) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroContainer.style.transform = "translateY(" + (scrolled * 0.3) + "px)";
        });
    }
});
