
const text = [
    "Aspiring Software Developer",
    "Python Developer",
    "Web Developer"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {

    const typingElement = document.getElementById("typing-text");

    if (charIndex < text[textIndex].length) {

        typingElement.textContent += text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(eraseEffect, 1500);

    }
}

function eraseEffect() {

    const typingElement = document.getElementById("typing-text");

    if (charIndex > 0) {

        typingElement.textContent =
            text[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    } else {

        textIndex++;

        if (textIndex >= text.length) {
            textIndex = 0;
        }

        setTimeout(typeEffect, 500);

    }
}

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("typing-text").textContent = "";

    typeEffect();

});
