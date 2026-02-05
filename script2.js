const longMessages = [
    "Saanvi, from the moment we met, everything changed... I've been thinking a lot about the timing of us. When I needed someone the most—more than I even realized—I met you. It honestly feels like more than just luck. The way you respect my feelings and truly value my sentiments means the world to me. You treat me with a kindness that feels almost godly, and I wanted you to know how much I cherish having you by my side.",
    "There's something so special about the way you look at me. You are so incredibly lovely, not just on the outside, but in how you treat me every single day. What amazes me most is how you understand me all the way down to my core. You see my emotions and understand what I'm feeling without me even having to say it. Thank you for being the person who finally gets me."
];

let openedCount = 0;

function openMessage(index) {
    const modal = document.getElementById('messageModal');
    const textElement = document.getElementById('popupText');
    const modalImg = document.getElementById('modalImage');
    const sourceImg = document.getElementById(`img${index + 1}`);

    // Set image source and show modal
    modalImg.src = sourceImg.src;
    modal.style.display = "block";
    
    // Reset and start typing
    textElement.innerHTML = "";
    typeWriter(longMessages[index], 0, textElement);
    
    openedCount++;
}

function typeWriter(text, i, element) {
    if (i < text.length) {
        element.innerHTML = text.substring(0, i + 1) + '<span class="cursor">|</span>';
        setTimeout(function() {
            typeWriter(text, i + 1, element);
        }, 35);
    } else {
        element.innerHTML = text;
        // Show final question after the second letter is finished
        if (openedCount >= 2) {
            setTimeout(() => {
                document.getElementById('final-question').classList.remove('hidden');
            }, 1000);
        }
    }
}

function closeMessage() {
    document.getElementById('messageModal').style.display = "none";
}

function moveButton() {
    const btn = document.getElementById('no-btn');
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

function celebrate() {
    alert("I knew you'd say yes! ❤️");
    // Add confetti here if you want!
}