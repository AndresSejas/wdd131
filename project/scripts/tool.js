// --- Tool 1 Password Strength Checker---
const passwordInput = document.querySelector("#password-input");
const strengthText = document.querySelector("#strength-text span");
const lengthCheck = document.querySelector("#length-check");
const upperCheck = document.querySelector("#upper-check");
const numberCheck = document.querySelector("#number-check");
const specialCheck = document.querySelector("#special-check");

passwordInput.addEventListener("input", (e) => {
    const password = e.target.value;

    const isLengthValid = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    // Actualizar clases visuales de los criterios
    updateCriterion(lengthCheck, isLengthValid);
    updateCriterion(upperCheck, hasUpper);
    updateCriterion(numberCheck, hasNumber);
    updateCriterion(specialCheck, hasSpecial);

    const score = [isLengthValid, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

    if (password.length === 0) {
        strengthText.textContent = "Not provided";
        strengthText.style.color = "var(--text-color)";
    } else if (score <= 2) {
        strengthText.textContent = "Weak";
        strengthText.style.color = "#ef4444"; 
    } else if (score === 3) {
        strengthText.textContent = "Moderate";
        strengthText.style.color = "#f59e0b"; 
    } else {
        strengthText.textContent = "Strong & Secure";
        strengthText.style.color = "#22c55e";
    }
});

function updateCriterion(element, isValid) {
    if (isValid) {
        element.classList.remove("invalid");
        element.classList.add("valid");
        element.textContent = `✔ ${element.textContent.substring(2)}`.replace("✔ ✔", "✔");
    } else {
        element.classList.remove("valid");
        element.classList.add("invalid");
        if (!element.textContent.startsWith("✖")) {
            element.textContent = `✖ ${element.textContent.substring(2)}`;
        }
    }
}


// --- Tool 2 Secure Password Generator ---
const generateBtn = document.querySelector("#generate-btn");
const generatedPasswordInput = document.querySelector("#generated-password");
const copyBtn = document.querySelector("#copy-btn");

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@$!%*?&";

generateBtn.addEventListener("click", () => {
    let password = "";
    const passwordLength = 12; 

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    generatedPasswordInput.value = `${password}`;
    copyBtn.textContent = "Copy";
});

// Copy button
copyBtn.addEventListener("click", () => {
    if (generatedPasswordInput.value) {
        navigator.clipboard.writeText(generatedPasswordInput.value);
        copyBtn.textContent = "Copied";
    }
});