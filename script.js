document.addEventListener('DOMContentLoaded', () => {
    const forgiveBtn = document.getElementById('forgiveBtn');
    const noBtn = document.getElementById('noBtn');
    const bribeText = document.getElementById('bribe-text');
    const response = document.getElementById('response');
    const question = document.getElementById('question');
    const visual = document.getElementById('visual-element');

    let noCount = 0;

    const bribes = [
        "Please? I'll bring you beautiful flowers! 🌸",
        "Still no? I'll bring your favorite chocolates too! 🍫",
        "What if I take you on a sunset date? 🌅",
        "I'll give you unlimited head massages for a week! 💆‍♀️",
        "Please my love... please forgive me. I'm lost without you. 🥺"
    ];

    // When she clicks NO
    noBtn.addEventListener('click', () => {
        if (noCount < bribes.length) {
            bribeText.innerText = bribes[noCount];
            noCount++;
            
            // Make the "Yes" button grow slightly each time she says no
            let currentScale = 1 + (noCount * 0.1);
            forgiveBtn.style.transform = `scale(${currentScale})`;
        } else {
            bribeText.innerText = "I won't stop trying until you say yes... ❤️";
        }
    });

    // When she finally clicks YES
    forgiveBtn.addEventListener('click', () => {
        document.querySelector('.button-group').style.display = 'none';
        question.style.display = 'none';
        bribeText.style.display = 'none';
        
        visual.innerHTML = '💖✨👑';
        response.classList.remove('hidden');
        
        // Final Celebration Hearts
        for(let i = 0; i < 50; i++) {
            setTimeout(createHeart, i * 100);
        }
    });

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('small-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 4000);
    }

    setInterval(createHeart, 600);
});