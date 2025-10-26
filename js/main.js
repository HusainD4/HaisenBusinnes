        // Global variables
        let cart = [];
        let cartCount = 0;
        let wishlist = [];
        let currentQuickViewProduct = null;
        let isDarkMode = false;

        // Initialize AOS
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });

        // Initialize Particles
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#ff6b6b'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.5,
                    random: false
                },
                size: {
                    value: 3,
                    random: true
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ff6b6b',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });

        // Hide loader when page is loaded
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 1500);
        });

        // Check saved dark mode preference
        window.addEventListener('DOMContentLoaded', () => {
            const savedDarkMode = localStorage.getItem('darkMode');
            if (savedDarkMode === 'true') {
                toggleDarkMode();
            }
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Back to top button
            const backToTop = document.getElementById('backToTop');
            if (window.scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });

        // Smooth scrolling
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



        // Portfolio filter
        function filterPortfolio(category) {
            const items = document.querySelectorAll('.portfolio-item');
            const buttons = document.querySelectorAll('.filter-btn');
            
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            items.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        }


        // Wishlist functions
        function toggleWishlist(button, productName) {
            const icon = button.querySelector('i');
            const isActive = button.classList.contains('active');
            
            if (isActive) {
                button.classList.remove('active');
                icon.className = 'far fa-heart';
                wishlist = wishlist.filter(item => item !== productName);
                showToast('Removed from wishlist', 'info');
            } else {
                button.classList.add('active');
                icon.className = 'fas fa-heart';
                wishlist.push(productName);
                showToast('Added to wishlist', 'success');
            }
        }

        // Quick view functions
        function quickView(productName, price) {
            currentQuickViewProduct = { name: productName, price: price };
            document.getElementById('quickViewModal').style.display = 'block';
            document.getElementById('quickViewTitle').textContent = productName;
            document.getElementById('quickViewPrice').textContent = `Rp ${price.toLocaleString('id-ID')}`;
            
            // Update wishlist state
            const wishlistBtn = document.getElementById('quickViewWishlist');
            if (wishlist.includes(productName)) {
                wishlistBtn.classList.add('active');
                wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
            } else {
                wishlistBtn.classList.remove('active');
                wishlistBtn.innerHTML = '<i class="far fa-heart"></i>';
            }
        }

        function closeQuickView() {
            document.getElementById('quickViewModal').style.display = 'none';
            currentQuickViewProduct = null;
        }

        function changeImage(thumbnail, src) {
            document.getElementById('mainImage').src = src;
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
        }

        function increaseQuickViewQuantity() {
            const input = document.getElementById('quickViewQuantity');
            const currentValue = parseInt(input.value);
            if (currentValue < 99) {
                input.value = currentValue + 1;
            }
        }

        function decreaseQuickViewQuantity() {
            const input = document.getElementById('quickViewQuantity');
            const currentValue = parseInt(input.value);
            if (currentValue > 1) {
                input.value = currentValue - 1;
            }
        }

        function addToCartFromQuickView() {
            if (!currentQuickViewProduct) return;
            
            const quantity = parseInt(document.getElementById('quickViewQuantity').value);
            for (let i = 0; i < quantity; i++) {
                addToCart(currentQuickViewProduct.name, currentQuickViewProduct.price);
            }
            
            closeQuickView();
        }

        function toggleQuickViewWishlist() {
            if (!currentQuickViewProduct) return;
            
            const wishlistBtn = document.getElementById('quickViewWishlist');
            const isActive = wishlistBtn.classList.contains('active');
            
            if (isActive) {
                wishlistBtn.classList.remove('active');
                wishlistBtn.innerHTML = '<i class="far fa-heart"></i>';
                wishlist = wishlist.filter(item => item !== currentQuickViewProduct.name);
                showToast('Removed from wishlist', 'info');
            } else {
                wishlistBtn.classList.add('active');
                wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
                wishlist.push(currentQuickViewProduct.name);
                showToast('Added to wishlist', 'success');
            }
        }

        // Search functionality
        function toggleSearch() {
            const searchModal = document.getElementById('searchModal');
            searchModal.style.display = searchModal.style.display === 'block' ? 'none' : 'block';
        }

        function handleSearch(event) {
            event.preventDefault();
            const searchTerm = event.target.querySelector('.search-input').value;
            showToast(`Searching for: ${searchTerm}`, 'info');
            toggleSearch();
        }

        // Contact form submission
        function handleContactSubmit(event) {
            event.preventDefault();
            showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
            event.target.reset();
        }

        // Newsletter subscription
        function handleNewsletter(event) {
            event.preventDefault();
            showToast('Successfully subscribed to our newsletter!', 'success');
            event.target.reset();
        }


    
        // Back to top
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Toast notification
        function showToast(message, type = 'info') {
            const toastContainer = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            
            const icons = {
                success: 'fa-check-circle',
                error: 'fa-exclamation-circle',
                info: 'fa-info-circle',
                warning: 'fa-exclamation-triangle'
            };
            
            const titles = {
                success: 'Success',
                error: 'Error',
                info: 'Information',
                warning: 'Warning'
            };
            
            toast.innerHTML = `
                <i class="fas ${icons[type]} toast-icon"></i>
                <div class="toast-content">
                    <div class="toast-title">${titles[type]}</div>
                    <div class="toast-message">${message}</div>
                </div>
                <span class="toast-close" onclick="this.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </span>
            `;
            
            toastContainer.appendChild(toast);
            
            setTimeout(() => {
                toast.style.animation = 'slideInRight 0.3s ease reverse';
                setTimeout(() => {
                    toast.remove();
                }, 300);
            }, 4000);
        }

        // Close modals when clicking outside
        window.addEventListener('click', (event) => {
            const cartModal = document.getElementById('cartModal');
            const searchModal = document.getElementById('searchModal');
            const quickViewModal = document.getElementById('quickViewModal');
            
            if (event.target === cartModal) {
                toggleCart();
            }
            
            if (event.target === searchModal) {
                toggleSearch();
            }
            
            if (event.target === quickViewModal) {
                closeQuickView();
            }
        });

        // Add parallax effect to hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });

        // Add hover effect to floating shapes
        document.querySelectorAll('.shape').forEach(shape => {
            shape.addEventListener('mouseenter', function() {
                this.style.opacity = '0.3';
                this.style.transform = 'scale(1.2)';
            });
            
            shape.addEventListener('mouseleave', function() {
                this.style.opacity = '0.1';
                this.style.transform = 'scale(1)';
            });
        });

        // Mobile menu handling
        document.addEventListener('DOMContentLoaded', function() {
            const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
            const navbarCollapse = document.querySelector('.navbar-collapse');
            
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (navbarCollapse.classList.contains('show')) {
                        navbarCollapse.classList.remove('show');
                    }
                });
            });
        });