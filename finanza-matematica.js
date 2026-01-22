/**
 * FINANZA MATEMATICA - Landing Page JavaScript
 * =============================================
 * Handles all interactive functionality including:
 * - Smooth scrolling
 * - Header scroll behavior
 * - Mobile menu
 * - FAQ accordion
 * - Popups (lead capture & exit intent)
 * - Scroll animations
 * - Counter animations
 * - Form handling
 * - Performance chart
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initHeader();
    initMobileMenu();
    initSmoothScroll();
    initFAQAccordion();
    initScrollAnimations();
    initCounterAnimations();
    initLeadPopup();
    initExitIntentPopup();
    initFormHandling();
    initVideoPlayer();
    initPerformanceChart();
    initMyfxbookWidget();
});

/**
 * Header Scroll Behavior
 * Adds 'scrolled' class when page is scrolled
 */
function initHeader() {
    const header = document.getElementById('header');

    function updateHeader() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', updateHeader);
    updateHeader();
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('nav');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        toggle.classList.toggle('active');

        // Animate hamburger to X
        const spans = toggle.querySelectorAll('span');
        if (toggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking nav links
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
            toggle.classList.remove('active');
            const spans = toggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

/**
 * Smooth Scrolling for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

/**
 * FAQ Accordion
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/**
 * Scroll Animations
 * Uses Intersection Observer to trigger animations when elements enter viewport
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-fade-up, .animate-fade-left, .animate-fade-right');

    if (!animatedElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Counter Animations
 * Animates numbers counting up when they enter viewport
 */
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-value[data-target], .counter-value[data-target]');

    if (!counters.length) return;

    const animateCounter = (counter) => {
        const target = parseFloat(counter.dataset.target);
        const duration = 2000;
        const startTime = performance.now();
        const isDecimal = target % 1 !== 0;

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = target * easeOut;

            if (isDecimal) {
                counter.textContent = current.toFixed(1);
            } else {
                counter.textContent = Math.floor(current).toLocaleString('it-IT');
            }

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                if (isDecimal) {
                    counter.textContent = target.toFixed(1);
                } else {
                    counter.textContent = target.toLocaleString('it-IT');
                }
            }
        }

        requestAnimationFrame(updateCounter);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => observer.observe(counter));
}

/**
 * Lead Capture Popup (60 seconds delay)
 */
function initLeadPopup() {
    const popup = document.getElementById('popup-overlay');
    const closeBtn = document.getElementById('popup-close');
    const dismissBtn = document.getElementById('popup-dismiss');
    const form = document.getElementById('popup-form');

    if (!popup) return;

    // Check if already shown/submitted
    if (localStorage.getItem('leadPopupShown')) return;

    // Show popup after 60 seconds
    const popupTimer = setTimeout(() => {
        showPopup(popup);
    }, 60000);

    // Close handlers
    closeBtn.addEventListener('click', () => hidePopup(popup));
    dismissBtn.addEventListener('click', () => {
        hidePopup(popup);
        localStorage.setItem('leadPopupShown', 'dismissed');
    });

    popup.addEventListener('click', (e) => {
        if (e.target === popup) hidePopup(popup);
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Here you would send data to your server
        console.log('Lead popup form data:', data);

        // Show success message
        form.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <svg style="width: 64px; height: 64px; color: #28A745; margin-bottom: 16px;" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <h3 style="margin-bottom: 8px;">Grazie!</h3>
                <p style="color: #666;">Ti contatteremo al più presto.</p>
            </div>
        `;

        localStorage.setItem('leadPopupShown', 'submitted');

        setTimeout(() => hidePopup(popup), 3000);
    });

    // Clear timer on scroll past certain point
    let hasScrolledFar = false;
    window.addEventListener('scroll', () => {
        if (!hasScrolledFar && window.scrollY > document.body.scrollHeight * 0.7) {
            hasScrolledFar = true;
        }
    });
}

/**
 * Exit Intent Popup
 */
function initExitIntentPopup() {
    const popup = document.getElementById('exit-popup-overlay');
    const closeBtn = document.getElementById('exit-popup-close');
    const dismissBtn = document.getElementById('exit-popup-dismiss');
    const form = document.getElementById('exit-popup-form');

    if (!popup) return;

    // Check if already shown
    if (localStorage.getItem('exitPopupShown')) return;

    let hasShown = false;

    // Detect exit intent (mouse leaving viewport from top)
    document.addEventListener('mouseout', (e) => {
        if (hasShown) return;
        if (e.clientY < 10 && e.relatedTarget === null) {
            hasShown = true;
            showPopup(popup);
            localStorage.setItem('exitPopupShown', 'true');
        }
    });

    // Close handlers
    closeBtn.addEventListener('click', () => hidePopup(popup));
    dismissBtn.addEventListener('click', () => hidePopup(popup));

    popup.addEventListener('click', (e) => {
        if (e.target === popup) hidePopup(popup);
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('exit-email').value;

        // Here you would send data to your server
        console.log('Exit popup email:', email);

        // Show success message
        form.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <svg style="width: 64px; height: 64px; color: #28A745; margin-bottom: 16px;" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <h3 style="margin-bottom: 8px;">Download in Arrivo!</h3>
                <p style="color: #666;">Controlla la tua email.</p>
            </div>
        `;

        setTimeout(() => hidePopup(popup), 3000);
    });
}

/**
 * Popup Helper Functions
 */
function showPopup(popup) {
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function hidePopup(popup) {
    popup.classList.remove('active');
    document.body.style.overflow = '';
}

// Close popups with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.popup-overlay.active, .exit-popup-overlay.active').forEach(popup => {
            hidePopup(popup);
        });
    }
});

/**
 * Form Handling
 */
function initFormHandling() {
    const contactForm = document.getElementById('contact-form');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg style="width: 20px; height: 20px; animation: spin 1s linear infinite;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" stroke-dasharray="31.416" stroke-dashoffset="10"/>
            </svg>
            <span>Invio in corso...</span>
        `;

        // Collect form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        // Simulate API call
        setTimeout(() => {
            console.log('Contact form data:', data);

            // Show success message
            contactForm.innerHTML = `
                <div class="form-success" style="text-align: center; padding: 40px;">
                    <svg style="width: 80px; height: 80px; color: #28A745; margin-bottom: 24px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <h3 style="font-size: 1.5rem; margin-bottom: 12px; color: #1A2744;">Richiesta Inviata!</h3>
                    <p style="color: #666; font-size: 1.1rem;">Grazie per averci contattato. Un nostro consulente ti ricontatterà entro 24 ore lavorative.</p>
                </div>
            `;
        }, 1500);
    });

    // Add CSS for spinner animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Video Player
 */
function initVideoPlayer() {
    const videoPlaceholder = document.getElementById('video-placeholder');
    const videoIframe = document.getElementById('hero-video');

    if (!videoPlaceholder || !videoIframe) return;

    videoPlaceholder.addEventListener('click', function() {
        // Replace with your actual YouTube/Vimeo video ID
        const videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

        videoIframe.src = videoUrl;
        videoIframe.classList.remove('hidden');
        videoPlaceholder.style.display = 'none';
    });
}

/**
 * Performance Chart (Chart.js)
 */
function initPerformanceChart() {
    const canvas = document.getElementById('performanceChart');

    if (!canvas || typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');

    // Sample data - replace with actual data
    const labels = ['2019', '2020', '2021', '2022', '2023', '2024'];
    const fmData = [100, 145, 198, 267, 342, 468]; // Cumulative performance
    const benchmarkData = [100, 116, 149, 131, 157, 189]; // S&P 500 approximation

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'FM Balanced',
                    data: fmData,
                    borderColor: '#C5A860',
                    backgroundColor: 'rgba(197, 168, 96, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#C5A860',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: 'S&P 500',
                    data: benchmarkData,
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: 'rgba(255, 255, 255, 0.5)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 1,
                    pointRadius: 3,
                    pointHoverRadius: 5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 39, 68, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#C5A860',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            const value = context.raw;
                            const change = value - 100;
                            return `${context.dataset.label}: ${change > 0 ? '+' : ''}${change.toFixed(0)}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        font: {
                            family: 'Inter'
                        }
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        font: {
                            family: 'Inter'
                        },
                        callback: function(value) {
                            return '+' + (value - 100) + '%';
                        }
                    },
                    min: 80,
                    suggestedMax: 500
                }
            }
        }
    });
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Lazy Loading Images
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if (!images.length) return;

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();

/**
 * Handle form validation styling
 */
document.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('invalid', function(e) {
        this.classList.add('invalid');
    });

    field.addEventListener('input', function() {
        if (this.classList.contains('invalid')) {
            this.classList.remove('invalid');
        }
    });
});

/**
 * Pricing card hover effects for desktop
 */
if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            document.querySelectorAll('.pricing-card').forEach(c => {
                if (c !== this && !c.classList.contains('featured')) {
                    c.style.opacity = '0.7';
                }
            });
        });

        card.addEventListener('mouseleave', function() {
            document.querySelectorAll('.pricing-card').forEach(c => {
                c.style.opacity = '1';
            });
        });
    });
}

/**
 * Track scroll depth for analytics
 */
let maxScrollDepth = 0;
window.addEventListener('scroll', throttle(() => {
    const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    if (scrollPercent > maxScrollDepth) {
        maxScrollDepth = scrollPercent;

        // Track milestones
        if (maxScrollDepth === 25 || maxScrollDepth === 50 || maxScrollDepth === 75 || maxScrollDepth === 100) {
            console.log(`Scroll depth: ${maxScrollDepth}%`);
            // Here you would send to your analytics
        }
    }
}, 250));

/**
 * Add active state to nav links based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', throttle(updateActiveNavLink, 100));

/**
 * Myfxbook Style Widget
 * Interactive returns table with strategy and year selection
 */
function initMyfxbookWidget() {
    const widget = document.getElementById('myfxbook-widget');
    const strategySelect = document.getElementById('strategy-select');
    const yearSelect = document.getElementById('year-select');

    if (!widget || !strategySelect || !yearSelect) return;

    // Base data for Conservative (1-3% range)
    const baseData = {
        2024: { months: [1.8, 2.4, 1.6, -0.7, 2.8, 2.1, 2.3, 1.4, 2.6, 1.9, -0.5, 2.5], maxDD: -1.2 },
        2023: { months: [2.1, 1.5, 2.5, 1.7, -0.8, 2.2, 1.9, 2.7, 1.3, 2.3, 2.0, 2.4], maxDD: -1.5 },
        2022: { months: [1.4, 2.3, 1.8, 2.6, 1.9, -0.5, 2.1, 1.6, 2.8, 1.2, 2.2, 2.0], maxDD: -1.1 },
        2021: { months: [1.9, 2.5, 1.5, 2.1, 1.7, 2.7, -0.4, 2.3, 1.8, 2.6, 1.4, 2.2], maxDD: -0.9 },
        2020: { months: [2.0, 1.6, -1.2, 2.8, 2.2, 1.8, 2.4, 1.4, 2.1, 2.7, 1.9, 2.3], maxDD: -1.8 }
    };

    // Strategy info
    const strategyInfo = {
        conservative: {
            icon: '🛡️',
            name: 'Conservative',
            targetReturn: '1-3%/mese',
            maxDD: '4-5%',
            multiplier: 1
        },
        balanced: {
            icon: '⚖️',
            name: 'Balanced',
            targetReturn: '2-6%/mese',
            maxDD: '8-10%',
            multiplier: 2
        },
        aggressive: {
            icon: '🚀',
            name: 'Aggressive',
            targetReturn: '3-9%/mese',
            maxDD: '12-15%',
            multiplier: 3
        }
    };

    // Generate performance data dynamically based on multiplier
    function getPerformanceData(strategy, year) {
        const info = strategyInfo[strategy];
        const base = baseData[year];
        return {
            months: base.months.map(m => parseFloat((m * info.multiplier).toFixed(1))),
            maxDD: parseFloat((base.maxDD * info.multiplier).toFixed(1))
        };
    }

    // Update widget based on selection
    function updateWidget() {
        const strategy = strategySelect.value;
        const year = yearSelect.value;
        const data = getPerformanceData(strategy, year);
        const info = strategyInfo[strategy];

        // Update widget data attribute for styling
        widget.setAttribute('data-strategy', strategy);

        // Update strategy info
        document.getElementById('strategy-badge').innerHTML = `
            <span class="badge-icon">${info.icon}</span>
            <span class="badge-name">${info.name}</span>
        `;
        document.getElementById('strategy-targets').innerHTML = `
            <span class="target-tag">Target: ${info.targetReturn}</span>
            <span class="target-tag">Max DD: ${info.maxDD}</span>
            <span class="target-tag">x${info.multiplier} Leva</span>
        `;

        // Build table
        const tbody = document.getElementById('returns-tbody');
        const months = data.months;
        const total = months.reduce((a, b) => a + b, 0);

        let row = `<tr><td>${year}</td>`;
        months.forEach(val => {
            const cls = val > 0 ? 'positive' : val < 0 ? 'negative' : 'neutral';
            const formatted = val > 0 ? `+${val.toFixed(1)}%` : val === 0 ? '-' : `${val.toFixed(1)}%`;
            row += `<td class="${cls}">${formatted}</td>`;
        });

        const totalCls = total > 0 ? 'positive' : total < 0 ? 'negative' : 'neutral';
        row += `<td class="total-col ${totalCls}">${total > 0 ? '+' : ''}${total.toFixed(1)}%</td></tr>`;
        tbody.innerHTML = row;

        // Calculate stats
        const positiveMonths = months.filter(m => m > 0).length;
        const bestMonth = Math.max(...months);
        const worstMonth = Math.min(...months);
        const avgMonth = total / 12;

        // Update stats
        document.getElementById('stat-ytd').textContent = `${total > 0 ? '+' : ''}${total.toFixed(1)}%`;
        document.getElementById('stat-ytd').className = `stat-value ${total > 0 ? 'positive' : 'negative'}`;

        document.getElementById('stat-positive').textContent = `${positiveMonths}/12`;

        document.getElementById('stat-best').textContent = `+${bestMonth.toFixed(1)}%`;

        document.getElementById('stat-worst').textContent = `${worstMonth.toFixed(1)}%`;
        document.getElementById('stat-worst').className = 'stat-value negative';

        document.getElementById('stat-dd').textContent = `${data.maxDD.toFixed(1)}%`;

        document.getElementById('stat-avg').textContent = `${avgMonth > 0 ? '+' : ''}${avgMonth.toFixed(2)}%`;
        document.getElementById('stat-avg').className = `stat-value ${avgMonth > 0 ? 'positive' : 'negative'}`;
    }

    // Event listeners
    strategySelect.addEventListener('change', updateWidget);
    yearSelect.addEventListener('change', updateWidget);

    // Initial render
    updateWidget();
}

console.log('Finanza Matematica - Landing Page Initialized');
