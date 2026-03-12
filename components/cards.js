/**
 * Cards Component
 * Reusable card components for displaying disease and food information
 */

class DiseaseCard {
    constructor(data) {
        this.data = data;
    }
    
    render() {
        return `
            <div class="disease-card" onclick="window.location.href='disease.html?id=${this.data.id}'">
                <div class="disease-card-icon">
                    <i class="fas ${this.data.icon}"></i>
                </div>
                <h3 class="disease-card-title">${this.data.name}</h3>
                <p class="disease-card-desc">${this.data.overview.substring(0, 120)}...</p>
                <span class="disease-card-btn">
                    View Details <i class="fas fa-arrow-right"></i>
                </span>
            </div>
        `;
    }
}

class FoodCard {
    constructor(data) {
        this.data = data;
    }
    
    render() {
        return `
            <div class="food-card">
                <div class="food-image">
                    <i class="fas ${this.data.icon}"></i>
                </div>
                <div class="food-content">
                    <h4>${this.data.name}</h4>
                    <p>${this.data.benefit}</p>
                </div>
            </div>
        `;
    }
}

class NutrientCard {
    constructor(data) {
        this.data = data;
    }
    
    render() {
        return `
            <div class="nutrient-card">
                <div class="nutrient-icon">
                    <i class="fas ${this.data.icon}"></i>
                </div>
                <h4>${this.data.name}</h4>
                <p>${this.data.benefit}</p>
            </div>
        `;
    }
}

class PrecautionCard {
    constructor(data) {
        this.data = data;
    }
    
    render() {
        return `
            <div class="precaution-card">
                <div class="precaution-icon">
                    <i class="fas ${this.data.icon}"></i>
                </div>
                <div class="precaution-content">
                    <h4>${this.data.title}</h4>
                    <p>${this.data.desc}</p>
                </div>
            </div>
        `;
    }
}

class MealCard {
    constructor(mealType, content) {
        this.mealType = mealType;
        this.content = content;
    }
    
    getIcon() {
        const icons = {
            breakfast: 'fa-coffee',
            lunch: 'fa-utensils',
            dinner: 'fa-moon',
            snacks: 'fa-cookie'
        };
        return icons[this.mealType] || 'fa-utensils';
    }
    
    render() {
        return `
            <div class="meal-card ${this.mealType}">
                <div class="meal-header">
                    <i class="fas ${this.getIcon()}"></i>
                    <h4>${this.mealType.charAt(0).toUpperCase() + this.mealType.slice(1)}</h4>
                </div>
                <ul class="meal-items">
                    ${this.content.split(this.mealType === 'snacks' ? ' / ' : ' + ').map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `;
    }
}

// Card container classes for managing multiple cards
class CardContainer {
    constructor(containerId, cardClass) {
        this.container = document.getElementById(containerId);
        this.cardClass = cardClass;
        this.cards = [];
    }
    
    addCard(data) {
        this.cards.push(new this.cardClass(data));
    }
    
    render() {
        if (this.container) {
            this.container.innerHTML = this.cards.map(card => card.render()).join('');
        }
    }
    
    clear() {
        this.cards = [];
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        DiseaseCard,
        FoodCard,
        NutrientCard,
        PrecautionCard,
        MealCard,
        CardContainer
    };
}

