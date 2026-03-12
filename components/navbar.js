/**
 * Navbar Component
 * Reusable navigation component
 */

class Navbar {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        this.options = {
            fixed: options.fixed !== false,
            transparent: options.transparent || false,
            ...options
        };
        
        if (this.container) {
            this.init();
        }
    }
    
    init() {
        this.render();
        this.attachEvents();
    }
    
    render() {
        const classes = ['navbar'];
        if (this.options.fixed) classes.push('fixed');
        if (this.options.transparent) classes.push('transparent');
        
        this.container.className = classes.join(' ');
    }
    
    attachEvents() {
        // Scroll event for transparent navbar
        if (this.options.transparent) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    this.container.classList.add('scrolled');
                } else {
                    this.container.classList.remove('scrolled');
                }
            });
        }
        
        // Mobile menu toggle
        const toggle = this.container.querySelector('.nav-toggle');
        if (toggle) {
            toggle.addEventListener('click', () => {
                const menu = this.container.querySelector('.nav-menu');
                menu.classList.toggle('active');
            });
        }
    }
    
    setActiveLink(href) {
        const links = this.container.querySelectorAll('.nav-link');
        links.forEach(link => {
            if (link.getAttribute('href') === href) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Navbar;
}

