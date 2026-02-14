// ===========================
// GLOBAL VARIABLES
// ===========================
let currentPage = 1;
let musicPlayers = {
    landing: document.getElementById('bgMusic1'),
    photos: document.getElementById('bgMusic2'),
    flower: document.getElementById('bgMusic3')
};

// ===========================
// INITIALIZATION
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    initializeHearts();
    initializePhotoUpload();
    
    // Set volume for all music players
    Object.values(musicPlayers).forEach(player => {
        if (player) player.volume = 1;
    });
});

// ===========================
// FLOATING HEARTS BACKGROUND
// ===========================
function initializeHearts() {
    const heartsContainer = document.querySelector('.hearts-bg');
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.animation = `floatHeart ${Math.random() * 10 + 15}s linear`;
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 25000);
    }
    
    // Create hearts periodically
    setInterval(createHeart, 800);
    
    // Initial hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 300);
    }
}

// ===========================
// PAGE NAVIGATION
// ===========================
function goToPage(pageNum) {
    // Hide current page
    const currentPageEl = document.querySelector('.page.active');
    if (currentPageEl) {
        currentPageEl.classList.remove('active');
    }
    
    // Show new page
    const newPage = document.getElementById('page' + pageNum);
    if (newPage) {
        newPage.classList.add('active');
        currentPage = pageNum;
        
        // Handle music transitions
        handleMusicTransition(pageNum);
        
        // Special page handlers
        if (pageNum === 6) {
            setTimeout(bloomFlower, 500);
        }
        
        if (pageNum === 8) {
            createConfetti();
        }
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===========================
// MUSIC CONTROL
// ===========================
let currentMusic = null; // Track currently playing music

function handleMusicTransition(pageNum) {
    let targetMusic = null;
    
    // Determine which music should play based on page
    if (pageNum >= 1 && pageNum <= 3) {
        targetMusic = 'landing';
    } else if (pageNum >= 4 && pageNum <= 5) {
        targetMusic = 'photos';
    } else if (pageNum >= 6 && pageNum <= 8) {
        targetMusic = 'flower';
    }
    
    // Only change music if we're switching to a different track
    if (targetMusic !== currentMusic) {
        // Stop current music
        if (currentMusic && musicPlayers[currentMusic]) {
            musicPlayers[currentMusic].pause();
            musicPlayers[currentMusic].currentTime = 0;
        }
        
        // Play new music
        if (targetMusic && musicPlayers[targetMusic]) {
            musicPlayers[targetMusic].play().catch(e => console.log('Music play prevented:', e));
            currentMusic = targetMusic;
        }
    }
    // If same music, let it continue playing (no restart)
}

// ===========================
// PAGE 1: PASSWORD CHECK
// ===========================
function checkPassword() {
    const input = document.getElementById('passwordInput');
    const password = input.value.trim().toLowerCase();
    
    if (password === '22agustus2025') {
        // Correct password
        goToPage(2);
    } else {
        // Wrong password - shake animation
        input.classList.add('shake');
        input.value = '';
        input.placeholder = 'Password salah! Coba lagi...';
        input.style.borderColor = '#ff4757';
        
        setTimeout(() => {
            input.classList.remove('shake');
            input.placeholder = 'Masukkan password...';
            input.style.borderColor = '';
        }, 500);
    }
}

// Allow Enter key for password
document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('passwordInput');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkPassword();
            }
        });
    }
});

// ===========================
// PAGE 2: WRONG ANSWER HANDLER
// ===========================
function handleWrongAnswer() {
    const btn = event.target;
    
    // Move button randomly
    const maxX = window.innerWidth - btn.offsetWidth - 40;
    const maxY = window.innerHeight - btn.offsetHeight - 40;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    btn.style.position = 'fixed';
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
    btn.style.transition = 'all 0.3s ease';
    
    // Change button text
    const funTexts = [
        'Yakin?? 😏',
        'Masa sih? 🤔',
        'Bohong deh! 😝',
        'Gak percaya! 😤',
        'Yakin nih? 🙃'
    ];
    
    btn.textContent = funTexts[Math.floor(Math.random() * funTexts.length)];
}

// ===========================
// PAGE 4: GIFT BOX ANIMATION
// ===========================
function openGiftBox() {
    const giftBox = document.querySelector('.gift-box');
    const giftBoxContainer = document.getElementById('giftBoxContainer');
    const photoAlbum = document.getElementById('photoAlbum');
    
    // Add opening animation
    giftBox.classList.add('opening');
    
    // Hide gift box and show photo album
    setTimeout(() => {
        giftBoxContainer.style.display = 'none';
        photoAlbum.style.display = 'block';
        
        // Trigger photo frame animations
        const frames = document.querySelectorAll('.photo-frame');
        frames.forEach((frame, index) => {
            setTimeout(() => {
                frame.style.animation = 'fadeIn 0.6s ease-out forwards';
            }, index * 150);
        });
    }, 1000);
}

// ===========================
// PHOTO UPLOAD & DISPLAY
// ===========================
function initializePhotoUpload() {
    // This function initializes the photo grid with placeholder
    // User will add their own photos by replacing the files
    const photoGrid = document.getElementById('photoGrid');
    
    if (!photoGrid) return;
    
    // Sample captions for photos
    const captions = [
        'Cantik banget! 💕',
        'Natural beauty 🌸',
        'Gorgeous as always! ✨',
        'Stunning! 😍',
        'Beautifuul soul 🌟',
        'Smile that lights up my day! ☀️',
        'Smile that lights up my day! ☀️',
        'Natural beauty 🌸'
    ];
    
    // Create photo frames (user will replace with actual photos)
    // Default: create 6 photo slots
    for (let i = 1; i <= 6; i++) {
        const frame = document.createElement('div');
        frame.className = 'photo-frame';
        frame.innerHTML = `
            <img src="images/photo${i}.jpg" alt="Photo ${i}" onerror="this.src='images/heart.gif'">
            <p class="photo-caption">${captions[i - 1]}</p>
        `;
        photoGrid.appendChild(frame);
    }
}

// ===========================
// PAGE 6: FLOWER BLOOM ANIMATION
// ===========================
function bloomFlower() {
    const flowerSvg = document.querySelector('.flower-svg');
    
    if (!flowerSvg) return;
    
    // Add click event to make flower rotate
    flowerSvg.addEventListener('click', function() {
        this.classList.toggle('bloomed');
        
        // Create sparkles around flower
        createSparkles(this);
    });
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = centerX + 'px';
        sparkle.style.top = centerY + 'px';
        sparkle.style.fontSize = '24px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        
        const angle = (Math.PI * 2 * i) / 12;
        const distance = 100;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        document.body.appendChild(sparkle);
        
        sparkle.animate([
            { 
                transform: 'translate(0, 0) scale(0) rotate(0deg)',
                opacity: 1
            },
            { 
                transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(1) rotate(360deg)`,
                opacity: 0
            }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// ===========================
// PAGE 7: FEEDBACK FORM
// ===========================
function sendFeedback() {
    const message = document.getElementById('feedbackMessage').value.trim();
    
    if (!message) {
        alert('Isi pesannya dulu dong~ 💌');
        return;
    }
    
    // Create WhatsApp message template
    const waMessage = `
*📧 Pesan Valentine dari Special Person*

━━━━━━━━━━━━━━━━━━━━
✨ *Pesan untuk Ilham:*

${message}

━━━━━━━━━━━━━━━━━━━━
💝 Terima kasih untuk hadiah Valentine yang sweet ini!

Dikirim dengan ❤️
📅 ${new Date().toLocaleDateString('id-ID', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    })}
    `.trim();
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(waMessage);
    
    // Replace with actual WhatsApp number (format: country code + number, no + or spaces)
    // Example: 628123456789 for Indonesian number
    const waNumber = '6288804012008'; // REPLACE THIS WITH ACTUAL NUMBER
    
    // Create WhatsApp URL
    const waURL = `https://wa.me/${waNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(waURL, '_blank');
    
    // Go to thank you page
    setTimeout(() => {
        goToPage(8);
    }, 500);
}

// ===========================
// PAGE 8: CONFETTI ANIMATION
// ===========================
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    
    if (!container) return;
    
    const colors = ['#FF6B9D', '#FFC0CB', '#C77DFF', '#FFD700', '#FF85A8'];
    
    function makeConfetti() {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
    
    // Create initial burst
    for (let i = 0; i < 50; i++) {
        setTimeout(makeConfetti, i * 30);
    }
    
    // Continue creating confetti
    const confettiInterval = setInterval(makeConfetti, 200);
    
    // Stop after 10 seconds
    setTimeout(() => {
        clearInterval(confettiInterval);
    }, 10000);
}

// ===========================
// SHAKE ANIMATION FOR ERROR
// ===========================
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    .shake {
        animation: shake 0.3s ease-in-out;
    }
`;
document.head.appendChild(style);

// ===========================
// MOBILE OPTIMIZATION
// ===========================
// Prevent zoom on input focus for mobile
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            if (window.innerWidth < 768) {
                document.body.style.zoom = '100%';
            }
        });
    });
});

// ===========================
// PREVENT CONTEXT MENU (OPTIONAL)
// ===========================
document.addEventListener('contextmenu', function(e) {
    // Allow context menu - user might want to save images
    // If you want to prevent it, uncomment below:
    // e.preventDefault();
});

// ===========================
// UTILITY FUNCTIONS
// ===========================
function playSound(soundName) {
    // Helper function to play sound effects if needed
    const audio = new Audio(`sounds/${soundName}.mp3`);
    audio.volume = 0.5;
    audio.play().catch(e => console.log('Sound play prevented:', e));
}

// ===========================
// EASTER EGGS & FUN FEATURES
// ===========================
let clickCount = 0;
document.addEventListener('click', function(e) {
    clickCount++;
    
    // Easter egg: Create heart on every 10th click
    if (clickCount % 10 === 0) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '30px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '10000';
        heart.style.animation = 'floatUp 2s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 2000);
    }
});

// Add float up animation
const floatUpStyle = document.createElement('style');
floatUpStyle.textContent = `
    @keyframes floatUp {
        from {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        to {
            transform: translateY(-100px) scale(1.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatUpStyle);

// ===========================
// CONSOLE MESSAGE
// ===========================
console.log('%c💝 Happy Valentine\'s Day! 💝', 'font-size: 24px; color: #FF6B9D; font-weight: bold;');
console.log('%cMade with ❤️ by Ilham', 'font-size: 14px; color: #C77DFF;');
console.log('%cJangan lupa tersenyum hari ini! 😊', 'font-size: 12px; color: #FF85A8;');
