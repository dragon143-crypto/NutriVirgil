/**
 * Smart Disease Diet & Nutrition Advisor
 * Renderer Module - Handles rendering of UI components
 */

// Renderer Module
const Renderer = (function() {
    /**
     * Render disease cards for homepage
     */
    function renderDiseaseCards() {
        const container = document.getElementById('disease-cards');
        if (!container) return;
        
        // Get popular diseases (first 5)
        const diseases = Object.values(diseaseData).slice(0, 5);
        
        container.innerHTML = diseases.map(disease => `
            <div class="disease-card" onclick="window.location.href='disease.html?id=${disease.id}'">
                <div class="disease-card-icon">
                    <i class="fas ${disease.icon}"></i>
                </div>
                <h3 class="disease-card-title">${disease.name}</h3>
                <p class="disease-card-desc">${disease.overview.substring(0, 100)}...</p>
                <span class="disease-card-btn">
                    View Details <i class="fas fa-arrow-right"></i>
                </span>
            </div>
        `).join('');
    }
    
    /**
     * Render health tips
     */
    function renderHealthTips() {
        const container = document.getElementById('tips-slider');
        if (!container) return;
        
        container.innerHTML = healthTips.map((tip, index) => `
            <div class="tip-card" style="animation-delay: ${index * 0.1}s">
                <div class="tip-icon">
                    <i class="fas ${tip.icon}"></i>
                </div>
                <div class="tip-content">
                    <h3>${tip.title}</h3>
                    <p>${tip.content}</p>
                </div>
        `).join('');
    }
    
    /**
     * Render disease details page
     */
    function renderDiseaseDetails(disease) {
        // Render header
        document.getElementById('disease-title').textContent = disease.name;
        document.getElementById('disease-subtitle').textContent = `${disease.category} Condition`;
        document.getElementById('disease-icon').innerHTML = `<i class="fas ${disease.icon}"></i>`;
        
        // Render overview
        document.getElementById('overview-card').innerHTML = `
            <p>${disease.overview}</p>
        `;
        
        // Render premium precautions carousel
        const precautionsGrid = document.getElementById('precautions-grid');
        precautionsGrid.innerHTML = disease.precautions.map((precaution, index) => `
            <div class="precaution-premium fade-left" style="animation-delay: ${index * 0.1}s">
                <div class="precaution-badge">${index + 1}</div>
                <div class="precaution-icon-premium">
                    <i class="fas ${precaution.icon}"></i>
                </div>
                <div class="precaution-content">
                    <h4>${precaution.title}</h4>
                    <p>${precaution.desc}</p>
                </div>
            </div>
        `).join('');
        
        // Render nutrients with progress bars
        const nutrientsGrid = document.getElementById('nutrients-grid');
        nutrientsGrid.innerHTML = disease.nutrients.map((nutrient, index) => `
            <div class="nutrient-card fade-up" style="--progress-width: ${70 + index * 5}%;">
                <div class="nutrient-icon">
                    <i class="fas ${nutrient.icon}"></i>
                </div>
                <h4>${nutrient.name}</h4>
                <p>${nutrient.benefit}</p>
                <div class="nutrient-progress">
                    <div class="nutrient-progress-bar"></div>
                </div>
            </div>
        `).join('');
        
        // Render recommended foods gallery
        const foodsGrid = document.getElementById('foods-grid');
        foodsGrid.innerHTML = disease.recommendedFoods.map((food, index) => `
            <div class="food-gallery-item fade-up food-card" style="animation-delay: ${index * 0.1}s">
                <div class="food-image">
                    <img src="assets/images/${food.slug || food.name.toLowerCase().replace(/&/g, '').replace(/\\s+/g, '-').replace(/[^a-z0-9-]/g, '')}.png" alt="${food.name}" onerror="this.style.display='none'; this.parentNode.innerHTML='<i class=\"fas ${food.icon} fa-3x\"></i>'">
                </div>
                <div class="food-content">
                    <h4>${food.name}</h4>
                    <p>${food.benefit}</p>
                </div>
            </div>
        `).join('');
        
        // Render foods to avoid
        const avoidGrid = document.getElementById('avoid-grid');
        avoidGrid.innerHTML = disease.avoidFoods.map(food => `
            <div class="avoid-card">
                <div class="avoid-icon">
                    <i class="fas ${food.icon}"></i>
                </div>
                <h4>${food.name}</h4>
            </div>
        `).join('');
        
        // Render interactive meal plan tabs
        const mealplanContainer = document.getElementById('mealplan-container');
        const mealPlan = disease.mealPlan;
        mealplanContainer.innerHTML = `
            <div class="meal-tabs">
                <button class="meal-tab active" data-tab="breakfast">Breakfast</button>
                <button class="meal-tab" data-tab="lunch">Lunch</button>
                <button class="meal-tab" data-tab="dinner">Dinner</button>
                <button class="meal-tab" data-tab="snacks">Snacks</button>
            </div>
            <div id="meal-breakfast" class="meal-tab-content active fade-up">
                <div class="meal-card breakfast">
                    <ul class="meal-items">
                        ${mealPlan.breakfast.split(' + ').map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div id="meal-lunch" class="meal-tab-content fade-up">
                <div class="meal-card lunch">
                    <ul class="meal-items">
                        ${mealPlan.lunch.split(' + ').map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div id="meal-dinner" class="meal-tab-content fade-up">
                <div class="meal-card dinner">
                    <ul class="meal-items">
                        ${mealPlan.dinner.split(' + ').map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div id="meal-snacks" class="meal-tab-content fade-up">
                <div class="meal-card snacks">
                    <ul class="meal-items">
                        ${mealPlan.snacks.split(' / ').map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        // Add tab functionality
        const tabs = mealplanContainer.querySelectorAll('.meal-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.tab;
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                document.querySelectorAll('.meal-tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                document.getElementById(`meal-${target}`).classList.add('active');
            });
        });
        
        // Render nutrition chart
        renderNutrientChart(disease);
        
        // Render insights
        const insightsContainer = document.getElementById('insights-container');
        insightsContainer.innerHTML = disease.insights.map(insight => `
            <div class="insight-card">
                <h4><i class="fas fa-lightbulb"></i> ${insight.title}</h4>
                <p>${insight.desc}</p>
            </div>
        `).join('');
    }
    
    /**
     * Render nutrient chart using Chart.js
     */
    function renderNutrientChart(disease) {
        const ctx = document.getElementById('nutrientChart');
        if (!ctx) return;
        
        // Destroy existing chart if it exists
        if (window.nutrientChartInstance) {
            window.nutrientChartInstance.destroy();
        }
        
        // Create chart
        window.nutrientChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: disease.chartData.labels,
                datasets: [{
                    data: disease.chartData.values,
                    backgroundColor: disease.chartData.colors,
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateRotate: true,
                    animateScale: true
                }
            }
        });
        
        // Render legend
        const legendContainer = document.getElementById('chart-legend');
        if (legendContainer) {
            legendContainer.innerHTML = disease.chartData.labels.map((label, index) => `
                <div class="legend-item">
                    <div class="legend-color" style="background-color: ${disease.chartData.colors[index]}"></div>
                    <div class="legend-text">
                        <h5>${label}</h5>
                        <p>${disease.chartData.values[index]}% importance</p>
                    </div>
            `).join('');
        }
    }
    
    /**
     * Render disease comparison
     */
    function renderComparison(disease1, disease2) {
        const container = document.getElementById('compare-results');
        if (!container) return;
        
        // Common nutrients for radar chart
        const commonNutrients = ['Fiber', 'Protein', 'Potassium', 'Magnesium', 'Omega-3', 'Vitamin C'];
        const getNutrientValue = (disease, nutrient) => {
            const match = disease.nutrients.find(n => n.name === nutrient);
            return match ? 80 + Math.random() * 20 : 50; // Use existing nutrients + randomization for demo
        };
        
        container.innerHTML = `
            <div class="compare-charts fade-up">
                <div class="chart-compare-container">
                    <h3><i class="fas ${disease1.icon}"></i> ${disease1.name}</h3>
                    <div class="chart-wrapper">
                        <canvas id="chart1"></canvas>
                    </div>
                </div>
                <div class="vs-divider">
                    <i class="fas fa-balance-scale fa-2x"></i>
                </div>
                <div class="chart-compare-container">
                    <h3><i class="fas ${disease2.icon}"></i> ${disease2.name}</h3>
                    <div class="chart-wrapper">
                        <canvas id="chart2"></canvas>
                    </div>
                </div>
            </div>
            <div class="compare-grid">
                <div class="compare-column disease-1">
                    <h3><i class="fas ${disease1.icon}"></i> ${disease1.name}</h3>
                    <div class="compare-list">
                        <h4>Key Precautions</h4>
                        <ul>
                            ${disease1.precautions.slice(0, 3).map(p => `<li>${p.title}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                <div class="compare-column disease-2">
                    <h3><i class="fas ${disease2.icon}"></i> ${disease2.name}</h3>
                    <div class="compare-list">
                        <h4>Key Precautions</h4>
                        <ul>
                            ${disease2.precautions.slice(0, 3).map(p => `<li>${p.title}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        // Render radar charts
        renderRadarChart('chart1', disease1.name, commonNutrients.map(n => getNutrientValue(disease1, n)));
        renderRadarChart('chart2', disease2.name, commonNutrients.map(n => getNutrientValue(disease2, n)));
        
        container.classList.add('active');
    }
    
    function renderRadarChart(canvasId, title, data) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;
        
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Fiber', 'Protein', 'Potassium', 'Magnesium', 'Omega-3', 'Vitamin C'],
                datasets: [{
                    label: title,
                    data: data,
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(16, 185, 129, 1)',
                }]
            },
            options: {
                responsive: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { stepSize: 20 }
                    }
                },
                plugins: {
                    legend: { display: false }
                },
                animation: {
                    duration: 2000
                }
            }
        });
    }
    
    // Public API
    return {
        renderDiseaseCards: renderDiseaseCards,
        renderHealthTips: renderHealthTips,
        renderDiseaseDetails: renderDiseaseDetails,
        renderComparison: renderComparison
    };
})();

// Global function for onclick handlers
window.Renderer = Renderer;
