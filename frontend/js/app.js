// Main Application Logic
class NexusPlateApp {
    constructor() {
        this.currentView = 'scan';
        this.biometricData = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupNavigation();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.target.dataset.view;
                this.switchView(view);
            });
        });

        // Biometric Scan
        document.getElementById('start-scan').addEventListener('click', () => {
            this.startBiometricScan();
        });
    }

    setupNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.target.dataset.view;
                
                // Update active button
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Switch view
                this.switchView(view);
            });
        });
    }

    switchView(viewName) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        
        // Show target view
        document.getElementById(`${viewName}-view`).classList.add('active');
        this.currentView = viewName;
    }

    async startBiometricScan() {
        const scanBtn = document.getElementById('start-scan');
        scanBtn.classList.add('loading');

        try {
            // Simulate biometric analysis
            await this.simulateBiometricAnalysis();
            
            // Show results after scan
            setTimeout(() => {
                this.switchView('results');
                this.displayRestaurantResults();
                scanBtn.classList.remove('loading');
            }, 3000);

        } catch (error) {
            console.error('Scan failed:', error);
            scanBtn.classList.remove('loading');
        }
    }

    simulateBiometricAnalysis() {
        return new Promise((resolve) => {
            const stats = [
                { element: '.stress-fill', target: 65 },
                { element: '.energy-fill', target: 45 },
                { element: '.mood-fill', target: 70 }
            ];

            let completed = 0;

            stats.forEach(stat => {
                const element = document.querySelector(stat.element);
                const valueElement = element.parentElement.nextElementSibling;
                
                let current = 0;
                const increment = stat.target / 50;
                
                const interval = setInterval(() => {
                    current += increment;
                    if (current >= stat.target) {
                        current = stat.target;
                        clearInterval(interval);
                        completed++;
                        
                        if (stat.element === '.mood-fill') {
                            valueElement.textContent = this.getMoodLabel(stat.target);
                        } else {
                            valueElement.textContent = Math.round(current) + '%';
                        }
                        
                        if (completed === stats.length) {
                            resolve();
                        }
                    }
                    
                    element.style.width = current + '%';
                    
                    if (stat.element !== '.mood-fill') {
                        valueElement.textContent = Math.round(current) + '%';
                    }
                }, 30);
            });
        });
    }

    getMoodLabel(value) {
        if (value < 30) return 'Stressed';
        if (value < 60) return 'Neutral';
        if (value < 80) return 'Good';
        return 'Excellent';
    }

    displayRestaurantResults() {
        const resultsGrid = document.getElementById('results-grid');
        
        // Mock restaurant data
        const restaurants = [
            {
                name: "The Zen Garden",
                rating: 4.5,
                match: 92,
                price: "$$",
                cuisine: "Asian Fusion",
                description: "Calming atmosphere with magnesium-rich foods perfect for stress relief",
                reason: "Matches your need for calming foods and peaceful environment"
            },
            {
                name: "Energy Boost Cafe",
                rating: 4.3,
                match: 87,
                price: "$",
                cuisine: "Healthy & Organic",
                description: "Protein-packed meals with complex carbs for sustained energy",
                reason: "Optimal nutrition for your current energy levels"
            },
            {
                name: "Comfort Kitchen",
                rating: 4.7,
                match: 95,
                price: "$$$",
                cuisine: "Modern American",
                description: "Warm, comforting dishes in a cozy, inviting atmosphere",
                reason: "Perfect match for your mood and comfort needs"
            }
        ];

        resultsGrid.innerHTML = restaurants.map(restaurant => `
            <div class="restaurant-card">
                <div class="restaurant-header">
                    <h3 class="restaurant-name">${restaurant.name}</h3>
                    <div class="restaurant-match">${restaurant.match}% Match</div>
                </div>
                <div class="restaurant-rating">
                    <span class="rating-stars">⭐ ${restaurant.rating}</span>
                    <span class="restaurant-price">${restaurant.price}</span>
                    <span class="restaurant-cuisine">${restaurant.cuisine}</span>
                </div>
                <p class="restaurant-description">${restaurant.description}</p>
                <div class="restaurant-reason">
                    <strong>Why it's perfect:</strong> ${restaurant.reason}
                </div>
            </div>
        `).join('');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NexusPlateApp();
});