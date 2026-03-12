/**
 * Smart Disease Diet & Nutrition Advisor
 * Search Module - Handles disease search functionality
 */

// Search Module
const SearchModule = (function() {
    // Private variables
    let searchTimeout = null;
    
    /**
     * Initialize search functionality
     */
    function init() {
        const searchInput = document.getElementById('disease-search');
        const suggestionsBox = document.getElementById('search-suggestions');
        
        if (searchInput) {
            // Add input event listener
            searchInput.addEventListener('input', handleInput);
            
            // Add click outside listener to close suggestions
            document.addEventListener('click', handleClickOutside);
            
            // Handle enter key
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    handleSearch();
                }
            });
        }
        
        // Populate compare dropdowns
        populateCompareDropdowns();
    }
    
    /**
     * Handle search input
     */
    function handleInput(e) {
        const query = e.target.value.trim().toLowerCase();
        const suggestionsBox = document.getElementById('search-suggestions');
        
        // Clear previous timeout
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        
        // Show loading or results
        if (query.length === 0) {
            suggestionsBox.classList.remove('active');
            suggestionsBox.innerHTML = '';
            return;
        }
        
        // Debounce search
        searchTimeout = setTimeout(() => {
            const results = searchDiseases(query);
            displaySuggestions(results, query);
        }, 300);
    }
    
    /**
     * Search diseases by query
     */
    function searchDiseases(query) {
        const results = [];
        
        for (const [key, disease] of Object.entries(diseaseData)) {
            // Search in name, category, and overview
            const searchText = `${disease.name} ${disease.category} ${disease.overview}`.toLowerCase();
            
            if (searchText.includes(query)) {
                results.push({
                    id: disease.id,
                    name: disease.name,
                    category: disease.category,
                    icon: disease.icon,
                    matchType: disease.name.toLowerCase().startsWith(query) ? 'exact' : 'partial'
                });
            }
        }
        
        // Sort by exact matches first, then partial matches
        results.sort((a, b) => {
            if (a.matchType === 'exact' && b.matchType !== 'exact') return -1;
            if (b.matchType === 'exact' && a.matchType !== 'exact') return 1;
            return a.name.localeCompare(b.name);
        });
        
        return results;
    }
    
    /**
     * Display search suggestions
     */
    function displaySuggestions(results, query) {
        const suggestionsBox = document.getElementById('search-suggestions');
        
        if (results.length === 0) {
            suggestionsBox.innerHTML = `
                <div class="suggestion-item">
                    <i class="fas fa-search"></i>
                    <span>No diseases found for "${query}"</span>
                </div>
            `;
            suggestionsBox.classList.add('active');
            return;
        }
        
        // Limit to 5 results
        const limitedResults = results.slice(0, 5);
        
        suggestionsBox.innerHTML = limitedResults.map(disease => `
            <div class="suggestion-item" onclick="SearchModule.selectDisease('${disease.id}')">
                <i class="fas ${disease.icon}"></i>
                <div>
                    <strong>${highlightMatch(disease.name, query)}</strong>
                    <small style="color: var(--text-gray); display: block;">${disease.category}</small>
                </div>
            </div>
        `).join('');
        
        suggestionsBox.classList.add('active');
    }
    
    /**
     * Highlight matching text
     */
    function highlightMatch(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<strong style="color: var(--primary-color);">$1</strong>');
    }
    
    /**
     * Handle click outside suggestions
     */
    function handleClickOutside(e) {
        const suggestionsBox = document.getElementById('search-suggestions');
        const searchContainer = document.querySelector('.search-container');
        
        if (searchContainer && !searchContainer.contains(e.target)) {
            suggestionsBox.classList.remove('active');
        }
    }
    
    /**
     * Handle search button click
     */
    function handleSearch() {
        const searchInput = document.getElementById('disease-search');
        const query = searchInput.value.trim().toLowerCase();
        
        if (query.length === 0) return;
        
        const results = searchDiseases(query);
        
        if (results.length > 0) {
            // Navigate to first result
            window.location.href = `disease.html?id=${results[0].id}`;
        } else {
            // Show no results message
            alert('No diseases found. Please try a different search term.');
        }
    }
    
    /**
     * Select a disease from suggestions
     */
    function selectDisease(diseaseId) {
        window.location.href = `disease.html?id=${diseaseId}`;
    }
    
    /**
     * Populate compare dropdowns
     */
    function populateCompareDropdowns() {
        const dropdown1 = document.getElementById('compare-disease-1');
        const dropdown2 = document.getElementById('compare-disease-2');
        
        if (!dropdown1 || !dropdown2) return;
        
        const options = Object.values(diseaseData).map(disease => 
            `<option value="${disease.id}">${disease.name}</option>`
        ).join('');
        
        dropdown1.innerHTML = `<option value="">Choose a disease...</option>${options}`;
        dropdown2.innerHTML = `<option value="">Choose a disease...</option>${options}`;
    }
    
    // Public API
    return {
        init: init,
        handleSearch: handleSearch,
        selectDisease: selectDisease
    };
})();

// Global function for onclick handlers
window.SearchModule = SearchModule;

