// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.classList.toggle('dark', currentTheme === 'dark');

darkModeToggle?.addEventListener('click', () => {
    html.classList.toggle('dark');
    const theme = html.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
});

// Animated Counter
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

// Initialize counters on page load
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const counterObserverOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
                counterObserver.unobserve(entry.target);
            }
        });
    }, counterObserverOptions);

    counters.forEach(counter => counterObserver.observe(counter));
});

// Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            scrollObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with fade-up animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animate-fade-up');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        scrollObserver.observe(el);
    });
});

// Form Validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('border-red-500');
            input.classList.remove('border-gray-300');
        } else {
            input.classList.remove('border-red-500');
            input.classList.add('border-gray-300');
        }
    });

    return isValid;
}

// Show Alert
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} fixed top-20 right-4 z-50 max-w-md`;
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.style.opacity = '0';
        alertDiv.style.transform = 'translateX(100%)';
        setTimeout(() => alertDiv.remove(), 300);
    }, 3000);
}

// Loading State
function setLoading(element, isLoading) {
    if (isLoading) {
        element.disabled = true;
        element.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Loading...';
    } else {
        element.disabled = false;
    }
}

// Smooth Scroll
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Active navigation highlighting based on current page
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('header nav a[href$=".html"]');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (!linkPath) return;

        // Match by filename only (e.g., "index.html", "dashboard.html")
        if (linkPath === path || (path === '' && linkPath === 'index.html')) {
            link.classList.add('text-purple-600', 'dark:text-purple-400', 'font-semibold');
        }
    });
});

// Debounce Function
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

// Search Functionality (basic text filtering on search results page)
const searchInput = document.querySelector('section input[type="text"][placeholder*="Search"]');
if (searchInput) {
    const debouncedSearch = debounce((query) => {
        const cards = document.querySelectorAll('.item-card');
        const q = query.toLowerCase().trim();
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = !q || text.includes(q) ? '' : 'none';
        });
    }, 300);

    searchInput.addEventListener('input', (e) => {
        debouncedSearch(e.target.value);
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
    
    const colors = {
        info: 'bg-blue-500 text-white',
        success: 'bg-green-500 text-white',
        error: 'bg-red-500 text-white',
        warning: 'bg-yellow-500 text-white'
    };

    notification.className += ` ${colors[type]}`;
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);

    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Bookmark/Save Toggle
function toggleBookmark(button) {
    const icon = button.querySelector('i');
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        button.classList.add('text-yellow-500');
        showNotification('Saved to favorites', 'success');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        button.classList.remove('text-yellow-500');
        showNotification('Removed from favorites', 'info');
    }
}

// Copy to Clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy', 'error');
    });
}

// Initialize Tooltips
document.addEventListener('DOMContentLoaded', () => {
    const tooltips = document.querySelectorAll('[data-tooltip]');
    tooltips.forEach(tooltip => {
        tooltip.addEventListener('mouseenter', () => {
            // Tooltip is handled by CSS
        });
    });
});

// Page Load Animation
window.addEventListener('load', () => {
    document.body.classList.add('page-transition');
});

// Handle Form Submissions
document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form.id === 'loginForm' || form.id === 'registerForm') {
        e.preventDefault();
        if (validateForm(form.id)) {
            const submitBtn = form.querySelector('button[type="submit"]');
            setLoading(submitBtn, true);
            
            // Simulate API call
            setTimeout(() => {
                setLoading(submitBtn, false);
                showNotification('Form submitted successfully!', 'success');
                // Redirect logic here
            }, 1500);
        } else {
            showNotification('Please fill all required fields', 'error');
        }
    }
});

// OTP Input Auto-focus
const otpInputs = document.querySelectorAll('.otp-input');
otpInputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
        if (e.target.value.length === 1 && index < otpInputs.length - 1) {
            otpInputs[index + 1].focus();
        }
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && index > 0) {
            otpInputs[index - 1].focus();
        }
    });
});

// Filter Toggle
function toggleFilter() {
    const filterPanel = document.getElementById('filterPanel');
    if (filterPanel) {
        filterPanel.classList.toggle('hidden');
    }
}

// Search Filters & Sorting (Search Page)
function applySearchFilters() {
    const container = document.querySelector('.items-container');
    if (!container) return;

    const cards = Array.from(container.querySelectorAll('.item-card'));
    const categoryCheckboxes = Array.from(document.querySelectorAll('.filter-category'));
    const dateSelect = document.getElementById('dateFilter');
    const sortSelect = document.getElementById('sortFilter');

    // Selected categories
    let selectedCategories = categoryCheckboxes
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    if (!selectedCategories.length || selectedCategories.includes('all')) {
        selectedCategories = ['jobs', 'news', 'services', 'listings', 'documents', 'courses'];
    }

    // Date filter value (in days)
    const maxAgeDays = dateSelect ? parseInt(dateSelect.value || '0', 10) : 0;

    // Filter cards
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const ageDays = parseFloat(card.getAttribute('data-age-days') || '0');

        const matchCategory = selectedCategories.includes(cardCategory);
        const matchDate = !maxAgeDays || ageDays <= maxAgeDays;

        card.style.display = (matchCategory && matchDate) ? '' : 'none';
    });

    // Sort visible cards
    const sortBy = sortSelect ? sortSelect.value : 'relevance';
    const visibleCards = cards.filter(card => card.style.display !== 'none');

    visibleCards.sort((a, b) => {
        const aDate = parseFloat(a.getAttribute('data-age-days') || '0');
        const bDate = parseFloat(b.getAttribute('data-age-days') || '0');
        const aPop = parseFloat(a.getAttribute('data-popularity') || '0');
        const bPop = parseFloat(b.getAttribute('data-popularity') || '0');

        switch (sortBy) {
            case 'newest':
                return aDate - bDate; // lower age = newer
            case 'oldest':
                return bDate - aDate;
            case 'popular':
                return bPop - aPop;
            default:
                return 0; // relevance (no-op for this demo)
        }
    });

    visibleCards.forEach(card => container.appendChild(card));
}

// Initialize filters on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.items-container');
    if (!container) return;

    const categoryCheckboxes = document.querySelectorAll('.filter-category');
    const dateSelect = document.getElementById('dateFilter');
    const sortSelect = document.getElementById('sortFilter');
    const applyBtn = document.getElementById('applyFiltersBtn');

    categoryCheckboxes.forEach(cb => {
        cb.addEventListener('change', applySearchFilters);
    });

    dateSelect?.addEventListener('change', applySearchFilters);
    sortSelect?.addEventListener('change', applySearchFilters);
    applyBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        applySearchFilters();
    });

    // Initial apply
    applySearchFilters();
});

// Export functions for global use
window.showNotification = showNotification;
window.toggleBookmark = toggleBookmark;
window.copyToClipboard = copyToClipboard;
window.toggleFilter = toggleFilter;
window.applySearchFilters = applySearchFilters;

// Category modal (Categories Page)
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('categoryModal');
    if (!modal) return;

    const titleEl = document.getElementById('categoryModalTitle');
    const subtitleEl = document.getElementById('categoryModalSubtitle');
    const descEl = document.getElementById('categoryModalDescription');
    const pointsEl = document.getElementById('categoryModalPoints');
    const linkEl = document.getElementById('categoryModalLink');
    const iconEl = document.getElementById('categoryModalIcon');

    const closeButtons = [
        document.getElementById('closeCategoryModal'),
        document.getElementById('categoryModalCloseSecondary'),
    ];

    const categoryData = {
        jobs: {
            title: 'Jobs',
            subtitle: 'Find your next opportunity',
            description: 'Browse verified job openings from top companies across India, filtered by role, experience, and location.',
            points: [
                'IT, government, private, and startup jobs',
                'Filter by salary, experience, and location',
                'Save jobs and apply directly from your dashboard',
            ],
            link: 'search.html?category=jobs',
            iconClass: 'bg-gradient-to-br from-purple-500 to-pink-500',
            icon: 'fas fa-briefcase',
        },
        news: {
            title: 'News',
            subtitle: 'Stay updated in real-time',
            description: 'Read curated news and important updates that matter for your career, business, and daily life.',
            points: [
                'Industry, business, and government updates',
                'Local and national news highlights',
                'Personalised recommendations coming soon',
            ],
            link: 'search.html?category=news',
            iconClass: 'bg-gradient-to-br from-orange-500 to-yellow-500',
            icon: 'fas fa-newspaper',
        },
        services: {
            title: 'Services',
            subtitle: 'Connect with trusted providers',
            description: 'Discover professional and local services around you, from consultants to repair services.',
            points: [
                'Verified service providers',
                'Ratings and basic details at a glance',
                'Save favourite services for quick access',
            ],
            link: 'search.html?category=services',
            iconClass: 'bg-gradient-to-br from-green-500 to-emerald-500',
            icon: 'fas fa-concierge-bell',
        },
        listings: {
            title: 'Listings',
            subtitle: 'Buy, sell, and discover',
            description: 'Explore classifieds and marketplace listings for products, rentals, and more.',
            points: [
                'Post and manage your own listings',
                'Filter by price, type, and location',
                'Safe and structured listing format',
            ],
            link: 'search.html?category=listings',
            iconClass: 'bg-gradient-to-br from-indigo-500 to-violet-500',
            icon: 'fas fa-list',
        },
        documents: {
            title: 'Documents',
            subtitle: 'Central place for important files',
            description: 'Access important forms, policy documents, circulars, and downloadable resources.',
            points: [
                'Government and organisation documents',
                'Quick download links',
                'Bookmark important files for later',
            ],
            link: 'search.html?category=documents',
            iconClass: 'bg-gradient-to-br from-red-500 to-rose-500',
            icon: 'fas fa-file-alt',
        },
        courses: {
            title: 'Courses',
            subtitle: 'Learn and upskill online',
            description: 'Find online courses and learning material to grow your career and skills.',
            points: [
                'Technical, soft skills, and competitive exam courses',
                'Mix of free and paid content',
                'Track your favourite courses from dashboard',
            ],
            link: 'search.html?category=courses',
            iconClass: 'bg-gradient-to-br from-teal-500 to-cyan-500',
            icon: 'fas fa-graduation-cap',
        },
    };

    function openCategoryModal(key) {
        const data = categoryData[key];
        if (!data) return;

        titleEl.textContent = data.title;
        subtitleEl.textContent = data.subtitle;
        descEl.textContent = data.description;

        pointsEl.innerHTML = '';
        data.points.forEach(point => {
            const li = document.createElement('li');
            li.textContent = point;
            pointsEl.appendChild(li);
        });

        linkEl.href = data.link;

        iconEl.className = `w-12 h-12 rounded-xl flex items-center justify-center mr-3 ${data.iconClass}`;
        iconEl.innerHTML = `<i class="${data.icon} text-white text-xl"></i>`;

        modal.classList.remove('hidden');
    }

    function closeCategoryModal() {
        modal.classList.add('hidden');
    }

    document.querySelectorAll('.category-explore').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const key = btn.getAttribute('data-category');
            openCategoryModal(key);
        });
    });

    closeButtons.forEach(btn => {
        btn?.addEventListener('click', (e) => {
            e.preventDefault();
            closeCategoryModal();
        });
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeCategoryModal();
        }
    });
});
