        // Инициализация слайдеров
        if (document.querySelector('.results__slider')) {
            const resultsSlider = new Swiper('.results__slider', {
                loop: true,
                slidesPerView: 1,
                spaceBetween: 30,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    992: {
                        slidesPerView: 1,
                    }
                }
            });
        }
        
        // Mobile menu
        const burger = document.querySelector('.header__burger');
        const nav = document.querySelector('.header__nav');
        
        if (burger && nav) {
            burger.addEventListener('click', function() {
                this.classList.toggle('active');
                nav.classList.toggle('active');
                document.body.classList.toggle('lock');
            });
            
            // Close menu when clicking on links
            const navLinks = document.querySelectorAll('.header__nav a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    if (nav.classList.contains('active')) {
                        burger.classList.remove('active');
                        nav.classList.remove('active');
                        document.body.classList.remove('lock');
                    }
                });
            });
        }
        
        // Services tabs
        const tabBtns = document.querySelectorAll('.tab__btn');
        const tabPanes = document.querySelectorAll('.tab__pane');
        
        if (tabBtns.length && tabPanes.length) {
            tabBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const tabId = this.getAttribute('data-tab');
                    
                    // Remove active class from all buttons and panes
                    tabBtns.forEach(btn => btn.classList.remove('active'));
                    tabPanes.forEach(pane => pane.classList.remove('active'));
                    
                    // Add active class to current button and pane
                    this.classList.add('active');
                    document.getElementById(tabId).classList.add('active');
                });
            });
        }
        
        // Smooth scroll for anchor links
        const smoothLinks = document.querySelectorAll('a[href^="#"]');
        smoothLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const id = this.getAttribute('href');
                
                if (id === '#') return;
                
                document.querySelector(id).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        });
        
        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.querySelector('.header');
            if (window.pageYOffset > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Preloader
        window.addEventListener('load', function() {
            const preloader = document.querySelector('.preloader');
            if (preloader) {
                setTimeout(function() {
                    preloader.style.opacity = '0';
                    preloader.style.visibility = 'hidden';
                }, 500);
            }
        });