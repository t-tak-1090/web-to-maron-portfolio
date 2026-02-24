window.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        offset: 100,
        delay: 0,
        duration: 1500,
        easing: 'ease-in-out',
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
        });
    });
});

document.querySelectorAll(".p-img").forEach((img) => {
    const caption = img.querySelector(".p-img__caption");

    img.addEventListener("mouseenter", () => {
        caption.style.animation = "none";
        // 再描画を強制してアニメーションをリセット
        void caption.offsetWidth;
        caption.style.animation = "textDraw 1.8s ease forwards";
    });
});

// ハンバーガーメニュー
const header = document.querySelector('.l-header');
const hamburger = document.querySelector('#js-hamburger');
const nav = document.querySelector('.p-nav-sp');
const navLinks = document.querySelectorAll('.p-nav-sp__item a');
const overlay = document.querySelector('#js-overlay');
const body = document.body;

// ✅ 開閉処理
hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    nav.classList.toggle('open', isOpen);
    overlay.classList.toggle('open', isOpen);
    header.classList.toggle('open', isOpen);

    if (isOpen) {
        // スクロール固定
        const scrollY = window.scrollY;
        body.style.position = 'fixed';
        body.style.top = `-${scrollY}px`;
        body.style.width = '100%';
        body.dataset.scrollY = scrollY;
    } else {
        // 固定解除
        const scrollY = body.dataset.scrollY ? parseInt(body.dataset.scrollY, 10) : 0;
        body.style.position = '';
        body.style.top = '';
        body.style.width = '';
        window.scrollTo(0, scrollY);
        delete body.dataset.scrollY;
    }
});

// ✅ オーバーレイクリック時に閉じる
overlay.addEventListener('click', () => {
    closeMenu();
});

// ✅ メニュー内リンククリック時の処理
navLinks.forEach(link => {
    link.addEventListener('click', e => {
        const targetId = link.getAttribute('href');

        // 同一ページ内リンク（#〜）のとき
        if (targetId.startsWith('#')) {
            e.preventDefault(); // デフォルト動作を止める
            closeMenu(); // メニュー閉じる（body固定解除含む）

            // メニューアニメーションが閉じるのを少し待ってからスクロール
            setTimeout(() => {
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }, 400); // ← transitionに合わせて0.4秒ほど待つ
        } else {
            // 別ページリンクの場合は通常通り遷移
            closeMenu();
        }
    });
});

// ✅ 関数化して重複を整理
function closeMenu() {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    overlay.classList.remove('open');
    header.classList.remove('open');

    // スクロール固定解除
    const scrollY = body.dataset.scrollY ? parseInt(body.dataset.scrollY, 10) : 0;
    body.style.position = '';
    body.style.top = '';
    body.style.width = '';
    window.scrollTo(0, scrollY);
    delete body.dataset.scrollY;
}



// swiper
const swiper01 = new Swiper(".swiper01", {
    direction: "horizontal",
    loop: true,
    slidesPerView: 2,
    breakpoints: {
        767: {
            slidesPerView: 6,
        },
    },
    centeredSlides: true,
    speed: 6000,
    spaceBetween: 40,
    allowTouchMove: false,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
});

const swiper02 = new Swiper(".swiper02", {
    direction: "horizontal",
    loop: true,
    slidesPerView: 2,
    breakpoints: {
        767: {
            slidesPerView: 6,
        },
    },
    centeredSlides: true,
    speed: 6000,
    spaceBetween: 40,
    allowTouchMove: false,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: true,
    },
});

//Topボタン
const button = document.querySelector('.js-backToTop');

//クリックイベント
button.addEventListener('click', () => {
    //ページ上部へスムーススクロール
    window.scroll({
        top: 0,
        behavior: "smooth"
    });
});

//スクロールイベント
window.addEventListener('scroll', () => {
    //スクロール量を判定して要素にクラスを付与
    if(window.scrollY > 100){
        button.classList.add('is-active');
    }else{
        button.classList.remove('is-active');
    }
});

// 足跡画像を表示
document.addEventListener("DOMContentLoaded", () => {
    const footprintsGroups = document.querySelectorAll("[class^='p-foot-print__img-']");

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const imgs = entry.target.querySelectorAll("img");
                imgs.forEach((img, index) => {
                    setTimeout(() => {
                        img.classList.add("show");
                    }, index * 400); // 1枚ずつ0.4秒間隔で表示
                });
            }
        });
    }, { threshold: 0.2 });

    footprintsGroups.forEach(group => observer.observe(group));
});

// タッチ時にトグルでキャプションを出す（オプション）
document.addEventListener('DOMContentLoaded', () => {
    if ('ontouchstart' in window) {
        document.querySelectorAll('.js-open-modal').forEach(btn => {
            btn.addEventListener('touchstart', function (e) {
                // 最初のタッチでキャプション表示（2回目でボタンのデフォ挙動＝開く を期待する場合は調整）
                this.classList.toggle('is-touch-hover');
            });
        });
    }
});

// モーダル & スクロールヒント
window.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("js-modal");
    const openModalBtns = document.querySelectorAll(".js-open-modal");
    const closeModalBtns = document.querySelectorAll(".js-close-modal");
    const body = document.body;
    let scrollPosition = 0; // スクロール位置を保存

    // swiper
    const swiper = new Swiper(".swiper03", {
        loop: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        spaceBetween: 30,
        autoHeight: true,
    });

    // モーダルを開いたとき
    openModalBtns.forEach((openModalBtn) => {
        openModalBtn.addEventListener("click", () => {
            const modalIndex = openModalBtn.dataset.slideIndex;
            swiper.slideTo(modalIndex);
            modal.classList.add("is-active");

            // ✅ 背景固定（スクロール位置を保持）
            scrollPosition = window.scrollY;
            body.style.position = "fixed";
            body.style.top = `-${scrollPosition}px`;
            body.style.width = "100%";

            // 👉 ヒントを毎回リセットして表示
            const hints = modal.querySelectorAll(".p-modal__slide-scroll-hint");
            hints.forEach((hint) => {
                hint.classList.remove("show");
                void hint.offsetWidth;
                hint.classList.add("show");
            });
        });
    });

    // モーダルを閉じたとき
    closeModalBtns.forEach((closeModalBtn) => {
        closeModalBtn.addEventListener("click", () => {
            modal.classList.remove("is-active");

            // ✅ 背景固定解除（元の位置へ戻す）
            body.style.position = "";
            body.style.top = "";
            window.scrollTo(0, scrollPosition);

            // ヒントも非表示に戻す
            const hints = modal.querySelectorAll(".p-modal__slide-scroll-hint");
            hints.forEach((hint) => hint.classList.remove("show"));
        });
    });

    // 👉 PC / スマホでヒントを消す
    const slideImgs = document.querySelectorAll(".p-modal__slide-img");
    slideImgs.forEach((slideImg) => {
        const hint = slideImg.querySelector(".p-modal__slide-scroll-hint");
        if (!hint) return;

        slideImg.addEventListener("mouseenter", () => {
            hint.classList.remove("show");
        });
        slideImg.addEventListener("touchstart", () => {
            hint.classList.remove("show");
        }, { passive: true });
    });
});

// スクロールダウン
document.addEventListener("DOMContentLoaded", () => {
    const scrollDown = document.querySelector(".p-modal__scroll-down");
    const modalContent = document.querySelector(".p-modal__contents");

    if (!scrollDown || !modalContent) return;

    function handleModalScroll() {
        const { scrollTop, scrollHeight, clientHeight } = modalContent;

        // 下部に近づいたら非表示（50px 手前で消す）
        if (scrollTop + clientHeight >= scrollHeight - 50) {
            scrollDown.classList.add("is-hidden");
        } else {
            scrollDown.classList.remove("is-hidden");
        }
    }

    modalContent.addEventListener("scroll", handleModalScroll);

    // モーダルを開いた瞬間にも初期状態をチェック
    handleModalScroll();
});


// accordion
document.addEventListener("DOMContentLoaded", function () {
    const openBtn = document.querySelector(".open-btn");
    const closeBtn = document.querySelector(".close-btn");
    const menu = document.querySelector(".p-accordion__about-menu");

    // --- たかこ・たくみ画像要素 ---
    const takakoImg = document.querySelector(".p-about__img-takako");
    const takumiImg = document.querySelector(".p-about__img-takumi");

    if (openBtn && closeBtn && menu) {
        menu.style.maxHeight = "0px";
        menu.style.overflow = "hidden";
        menu.style.transition = "max-height 0.5s ease";

        // 開くとき
        openBtn.addEventListener("click", () => {
            menu.style.maxHeight = menu.scrollHeight + "px";
            menu.style.overflow = "visible";
            openBtn.style.display = "none";

            // たかこ画像反転
            if (takakoImg) {
                takakoImg.style.transform = "rotateY(180deg)";
                setTimeout(() => {
                    takakoImg.src = takakoImg.dataset.real;
                }, 300);
            }

            // たくみ画像反転
            if (takumiImg) {
                takumiImg.style.transform = "rotateY(180deg)";
                setTimeout(() => {
                    takumiImg.src = takumiImg.dataset.real;
                }, 300);
            }
        });

        // 閉じるとき
        closeBtn.addEventListener("click", () => {
            menu.style.maxHeight = "0px";
            menu.style.overflow = "hidden";
            openBtn.style.display = "block";

            // たかこ画像戻す
            if (takakoImg) {
                takakoImg.style.transform = "rotateY(0deg)";
                setTimeout(() => {
                    takakoImg.src = takakoImg.dataset.usual;
                }, 300);
            }

            // たくみ画像戻す
            if (takumiImg) {
                takumiImg.style.transform = "rotateY(0deg)";
                setTimeout(() => {
                    takumiImg.src = takumiImg.dataset.usual;
                }, 300);
            }
        });
    }
});





document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector(".btn__toggle");
    const menu = document.querySelector(".p-accordion__maintenance-menu");
    const switchIcon = document.querySelector(".btn__toggle-switch");
    const title = document.querySelector(".p-accordion__maintenance-title");

    toggleBtn.addEventListener("click", function () {
        if (menu.classList.contains("open")) {
            // 🔽 閉じる処理
            menu.style.maxHeight = menu.scrollHeight + "px";
            requestAnimationFrame(() => {
                menu.style.maxHeight = "0px";
            });

            const onTransitionEnd = () => {
                menu.classList.remove("open");
                title.classList.remove("open");
                switchIcon.classList.remove("is-open"); // → プラスに戻す
                menu.removeEventListener("transitionend", onTransitionEnd);
            };
            menu.addEventListener("transitionend", onTransitionEnd);
        } else {
            // 🔼 開く処理
            menu.style.maxHeight = menu.scrollHeight + "px";
            menu.classList.add("open");
            title.classList.add("open");
            switchIcon.classList.add("is-open"); // → マイナスに変更
        }
    });
});


// プライバシーポリシー
document.addEventListener("DOMContentLoaded", function () {
    const openButton = document.querySelector("#js-openPolicy");
    const popup = document.querySelector(".p-privacy");
    const closeButton = document.querySelector("#js-closePolicy");
    const popupBox = document.querySelector(".p-privacy__contents");

    let scrollY = 0;

    if (openButton && popup && closeButton && header) {
        // 開くとき
        openButton.addEventListener("click", function () {
            scrollY = window.scrollY;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.width = '100%';
            popup.classList.add("is-active");

            // ヘッダーを非表示
            header.style.display = "none";
        });

        // 閉じる処理
        function closePopup() {
            popup.classList.remove("is-active");
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.width = '';
            window.scrollTo(0, scrollY);

            // ヘッダーを再表示
            header.style.display = "";
        }

        // ✕ボタンで閉じる
        closeButton.addEventListener("click", closePopup);

        // 背景クリックで閉じる
        popup.addEventListener("click", function (e) {
            if (!popupBox.contains(e.target)) {
                closePopup();
            }
        });
    }
});