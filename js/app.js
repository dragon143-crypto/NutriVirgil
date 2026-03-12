/**
 * Smart Disease Diet & Nutrition Advisor
 * Main Application Module - Initialization and event handling
 */

// Main Application
const App = (function() {
    /**
     * Initialize the application
     */
    function init() {
        // Check which page we're on
        const isDiseasePage = document.querySelector('.disease-page');
        
        if (isDiseasePage) {
            // Disease details page
            initDiseasePage();
        } else {
            // Homepage
            initHomepage();
        }
        
        // Initialize navigation
        initNavigation();
        
        // Add scroll effects
        initScrollEffects();
    }
    
    /**
     * Initialize homepage
     */
    function initHomepage() {
        // Initialize search
        SearchModule.init();
        
        // Render disease cards
        Renderer.renderDiseaseCards();
        
        // Render health tips
        Renderer.renderHealthTips();
        
        // Setup compare functionality
        setupCompare();
    }
    
    /**
     * Initialize disease details page
     */
    function initDiseasePage() {
        // Get disease ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const diseaseId = urlParams.get('id');
        
        if (diseaseId && diseaseData[diseaseId]) {
            // Render disease details
            Renderer.renderDiseaseDetails(diseaseData[diseaseId]);
        } else {
            // Redirect to homepage if disease not found
            window.location.href = 'index.html';
        }
    }
    
    /**
     * Initialize navigation
     */
    function initNavigation() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                
                // Toggle icon
                const icon = navToggle.querySelector('i');
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
            
            // Close menu when clicking a link
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    navMenu.classList.remove('active');
                    const icon = navToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                });
            });
        }
    }
    
    /**
     * Initialize scroll effects
     */
    function initScrollEffects() {
        const navbar = document.getElementById('navbar');
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Initial check
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }
        
        // Scroll animations
        initScrollAnimations();
    }
    
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);
        
        // Observe all animated elements
        document.querySelectorAll('.fade-up, .fade-left, .fade-right, .stagger-children > *, .nutrient-card, .disease-card').forEach(el => {
            observer.observe(el);
        });
        
        // Stat counters (homepage)
        const statNumbers = document.querySelectorAll('.stat-number');
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statObserver.unobserve(entry.target);
                }
            });
        });
        statNumbers.forEach(stat => statObserver.observe(stat.parentElement));
    }
    
    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number[data-target]');
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            const count = { val: 0 };
            const duration = 2000;
            const increment = target / (duration / 16);
            
            const timer = setInterval(() => {
                count.val += increment;
                if (count.val >= target) {
                    stat.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(count.val);
                }
            }, 16);
        });
    }
    
    /**
     * Setup compare functionality
     */
    function setupCompare() {
        // The compare dropdowns are populated by SearchModule
        // This function handles the compare button click
        window.compareDiseases = function() {
            const disease1Id = document.getElementById('compare-disease-1').value;
            const disease2Id = document.getElementById('compare-disease-2').value;
            
            if (!disease1Id || !disease2Id) {
                alert('Please select two diseases to compare');
                return;
            }
            
            if (disease1Id === disease2Id) {
                alert('Please select two different diseases');
                return;
            }
            
            const disease1 = diseaseData[disease1Id];
            const disease2 = diseaseData[disease2Id];
            
            Renderer.renderComparison(disease1, disease2);
        };
    }
    
    /**
     * Load disease details (for disease page)
     */
    function loadDiseaseDetails(diseaseId) {
        if (diseaseData[diseaseId]) {
            Renderer.renderDiseaseDetails(diseaseData[diseaseId]);
        } else {
            window.location.href = 'index.html';
        }
    }
    
    // Public API
    return {
        init: init,
        loadDiseaseDetails: loadDiseaseDetails
    };
})();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    App.init();
});

// Global functions for onclick handlers
window.App = App;
window.compareDiseases = null; // Will be set in setupCompare

