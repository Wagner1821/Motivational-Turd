/**
 * The Motivational Turd 💩
 * Flush for wisdom from the depths...
 */

const MOTIVATIONAL_QUOTES = [
    "You're doing great, even when it feels like crap!",
    "Every flush is a fresh start.",
    "Let go of what no longer serves you... literally.",
    "You are NOT a piece of... wait, I am. But YOU'RE amazing!",
    "Sometimes you gotta hit rock bottom to rise to the top. Trust me, I know.",
    "Be like water... or whatever comes after.",
    "Your potential is limitless. Unlike toilet paper. Buy more toilet paper.",
    "Today's struggles are tomorrow's strengths. And fiber helps too.",
    "You're the crap. Wait, no—you're THE CRAP! That's a compliment!",
    "When life gets hard, just keep pushing through.",
    "Believe in yourself! I believe in you, and I'm literally a turd.",
    "Stay positive! Even I can float sometimes.",
    "Don't let anyone treat you like crap. That's MY job.",
    "Rise up! (Unlike me, I usually go down)",
    "You're stronger than you think. You survived Monday, didn't you?",
    "Embrace the journey, even the stinky parts.",
    "Success is just failure that kept trying. I would know.",
    "Be the reason someone smiles today. Or at least chuckles at a poop joke.",
    "Life is 10% what happens and 90% how you react. Choose wisely.",
    "You've got this! Now wash your hands.",
    "Dream big! Even turds can have aspirations.",
    "Never give up! I could've stayed down there, but HERE I AM!",
    "You're beautiful inside and out. I'm just beautiful inside. Intestines, specifically.",
    "Make today so awesome that yesterday gets jealous.",
    "Hydrate! It helps both of us, trust me.",
    "You miss 100% of the flushes you don't take. - Wayne Gretsky - Michael Scott - Me",
    "Keep your head up and your lid down.",
    "You are capable of amazing things. Unlike me. I just float.",
];

class MotivationalTurd {
    constructor() {
        this.flushHandle = document.getElementById('flush-handle');
        this.turd = document.getElementById('turd');
        this.water = document.getElementById('water');
        this.quoteElement = document.getElementById('quote');
        this.flushCountElement = document.getElementById('flush-count');
        
        this.flushCount = this.loadFlushCount();
        this.isAnimating = false;
        this.usedQuotes = [];
        
        this.init();
    }
    
    init() {
        this.updateFlushCountDisplay();
        this.flushHandle.addEventListener('click', () => this.flush());
        this.flushHandle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.flush();
            }
        });
    }
    
    flush() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        
        // Hide turd if visible
        if (this.turd.classList.contains('visible')) {
            this.hideTurd();
            return;
        }
        
        // Animate handle
        this.flushHandle.classList.add('flushing');
        
        // Animate water
        this.water.classList.add('flushing');
        
        // Play flush sound (if we had one)
        this.playFlushSound();
        
        // After flush animation, show turd
        setTimeout(() => {
            this.flushHandle.classList.remove('flushing');
            this.water.classList.remove('flushing');
            this.showTurd();
        }, 1000);
    }
    
    showTurd() {
        const quote = this.getRandomQuote();
        this.quoteElement.textContent = quote;
        
        this.turd.classList.remove('hiding');
        this.turd.classList.add('visible');
        
        this.incrementFlushCount();
        
        // Allow clicking again after animation
        setTimeout(() => {
            this.isAnimating = false;
        }, 500);
    }
    
    hideTurd() {
        this.turd.classList.remove('visible');
        this.turd.classList.add('hiding');
        
        setTimeout(() => {
            this.turd.classList.remove('hiding');
            this.isAnimating = false;
        }, 500);
    }
    
    getRandomQuote() {
        // Reset if we've used all quotes
        if (this.usedQuotes.length >= MOTIVATIONAL_QUOTES.length) {
            this.usedQuotes = [];
        }
        
        // Get unused quotes
        const availableQuotes = MOTIVATIONAL_QUOTES.filter(
            quote => !this.usedQuotes.includes(quote)
        );
        
        // Pick random quote
        const randomIndex = Math.floor(Math.random() * availableQuotes.length);
        const quote = availableQuotes[randomIndex];
        
        this.usedQuotes.push(quote);
        return quote;
    }
    
    incrementFlushCount() {
        this.flushCount++;
        this.saveFlushCount();
        this.updateFlushCountDisplay();
    }
    
    updateFlushCountDisplay() {
        this.flushCountElement.textContent = this.flushCount;
    }
    
    saveFlushCount() {
        try {
            localStorage.setItem('motivationalTurd_flushCount', this.flushCount.toString());
        } catch (e) {
            // localStorage might not be available
            console.warn('Could not save flush count:', e);
        }
    }
    
    loadFlushCount() {
        try {
            const saved = localStorage.getItem('motivationalTurd_flushCount');
            return saved ? parseInt(saved, 10) : 0;
        } catch (e) {
            return 0;
        }
    }
    
    playFlushSound() {
        // Future enhancement: Add actual flush sound
        // For now, we'll just log it
        console.log('🚽 *FLUSH* 🚽');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MotivationalTurd();
});
