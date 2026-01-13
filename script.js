// Star Rating System - JavaScript

class StarRatingSystem {
    constructor() {
        this.stars = document.querySelectorAll('.star');
        this.resetBtn = document.getElementById('resetBtn');
        this.currentRatingDisplay = document.querySelector('.current-rating');
        this.ratingLabel = document.querySelector('.rating-label');
        this.ratingMessage = document.getElementById('ratingMessage');
        
        this.currentRating = 0;
        this.ratings = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        
        this.ratingTexts = {
            1: '😞 Poor',
            2: '😐 Fair',
            3: '😊 Good',
            4: '😄 Very Good',
            5: '🤩 Excellent'
        };
        
        this.ratingMessages = {
            1: 'We\'re sorry to hear that! Please let us know how we can improve.',
            2: 'Thank you for your feedback. We\'ll do better!',
            3: 'Thank you! We appreciate your feedback.',
            4: 'Great! We\'re glad you enjoyed it.',
            5: 'Awesome! Thank you for the 5-star rating!'
        };
        
        this.initializeLocalStorage();
        this.attachEventListeners();
        this.updateStatsDisplay();
    }
    
    initializeLocalStorage() {
        const stored = localStorage.getItem('starRatings');
        if (stored) {
            this.ratings = JSON.parse(stored);
        }
    }
    
    saveToLocalStorage() {
        localStorage.setItem('starRatings', JSON.stringify(this.ratings));
    }
    
    attachEventListeners() {
        this.stars.forEach(star => {
            star.addEventListener('click', (e) => this.handleStarClick(e));
            star.addEventListener('mouseover', (e) => this.handleStarHover(e));
        });
        
        document.getElementById('starRating').addEventListener('mouseleave', () => {
            this.resetStarDisplay();
        });
        
        this.resetBtn.addEventListener('click', () => this.resetRating());
    }
    
    handleStarClick(event) {
        const value = parseInt(event.target.dataset.value);
        this.currentRating = value;
        this.ratings[value]++;
        
        this.updateActiveStars(value);
        this.updateDisplay(value);
        this.updateStatsDisplay();
        this.saveToLocalStorage();
    }
    
    handleStarHover(event) {
        const value = parseInt(event.target.dataset.value);
        this.updateActiveStars(value, true);
    }
    
    updateActiveStars(value, isHover = false) {
        this.stars.forEach(star => {
            const starValue = parseInt(star.dataset.value);
            if (starValue <= value) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
    
    resetStarDisplay() {
        if (this.currentRating > 0) {
            this.updateActiveStars(this.currentRating);
        } else {
            this.stars.forEach(star => star.classList.remove('active'));
        }
    }
    
    updateDisplay(rating) {
        this.currentRatingDisplay.textContent = rating;
        this.ratingLabel.textContent = this.ratingTexts[rating];
        this.ratingMessage.textContent = this.ratingMessages[rating];
        
        // Add animation
        this.currentRatingDisplay.style.animation = 'none';
        setTimeout(() => {
            this.currentRatingDisplay.style.animation = 'popIn 0.3s ease';
        }, 10);
    }
    
    updateStatsDisplay() {
        let totalRatings = 0;
        for (let i = 1; i <= 5; i++) {
            totalRatings += this.ratings[i];
        }
        
        document.getElementById('totalRatings').textContent = totalRatings;
        
        for (let i = 1; i <= 5; i++) {
            const count = this.ratings[i];
            const percentage = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
            
            document.getElementById(`stat${i}`).style.width = percentage + '%';
            document.getElementById(`count${i}`).textContent = count;
        }
    }
    
    resetRating() {
        this.currentRating = 0;
        this.currentRatingDisplay.textContent = '0';
        this.ratingLabel.textContent = '';
        this.ratingMessage.textContent = '';
        
        this.stars.forEach(star => star.classList.remove('active'));
    }
}

// Initialize the rating system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new StarRatingSystem();
});
