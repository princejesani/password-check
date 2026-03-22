/* C:\Users\princ\.gemini\antigravity\scratch\password-checker\script.js */
document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('password-input');
    const toggleBtn = document.getElementById('toggle-password');
    const strengthBar = document.getElementById('strength-bar');
    const strengthLabel = document.getElementById('strength-label');
    const strengthPercentage = document.getElementById('strength-percentage');

    // Toggle password visibility functionality
    toggleBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Update the eye icon
        const icon = toggleBtn.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });

    const requirements = {
        length: document.getElementById('req-length'),
        upper: document.getElementById('req-upper'),
        lower: document.getElementById('req-lower'),
        number: document.getElementById('req-number'),
        symbol: document.getElementById('req-symbol'),
        diverse: document.getElementById('req-diverse')
    };

    const symbols = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

    passwordInput.addEventListener('input', (event) => {
        const password = event.target.value;
        const result = checkPasswordStrength(password);
        updateUI(result);
    });

    function checkPasswordStrength(password) {
        let score = 0;
        const totalPossible = 100;

        if (password.length === 0) return { score: 0, label: 'Waiting...', requirements: {} };

        const checks = {
            length: password.length >= 8,
            upper: /[A-Z]/.test(password),
            lower: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            symbol: symbols.test(password),
            diverse: false
        };

        // Base score calculations
        if (checks.length) score += 20;
        if (checks.upper) score += 15;
        if (checks.lower) score += 15;
        if (checks.number) score += 15;
        if (checks.symbol) {
            // Check for multiple symbols (User: "almost all simbol then it is strong")
            const symbolCount = (password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g) || []).length;
            if (symbolCount >= 3) {
                score += 25; // Bonus for many symbols
            } else {
                score += 15;
            }
        }

        // Diversity/Complexity check
        const typesCount = [checks.upper, checks.lower, checks.number, checks.symbol].filter(Boolean).length;
        if (typesCount >= 3 && password.length >= 10) {
            checks.diverse = true;
            score += 10;
        }

        // Clip score to 100
        score = Math.min(score, 100);

        let label = 'Weak';
        let color = '#ef4444'; // --weak

        if (score > 85) {
            label = 'Very Strong';
            color = '#3b82f6'; // --very-strong
        } else if (score > 60) {
            label = 'Strong';
            color = '#10b981'; // --strong
        } else if (score > 35) {
            label = 'Medium';
            color = '#f59e0b'; // --medium
        }

        return { score, label, color, requirements: checks };
    }

    function updateUI({ score, label, color, requirements: metReqs }) {
        strengthBar.style.width = `${score}%`;
        strengthBar.style.backgroundColor = color;
        strengthLabel.innerText = label;
        strengthLabel.style.color = color;
        strengthPercentage.innerText = `${score}%`;

        // Update requirements list
        for (const req in requirements) {
            if (metReqs[req]) {
                requirements[req].classList.add('met');
                requirements[req].querySelector('i').className = 'fa-solid fa-circle-check';
                requirements[req].style.color = color;
            } else {
                requirements[req].classList.remove('met');
                requirements[req].querySelector('i').className = 'fa-solid fa-circle';
                requirements[req].style.color = '';
            }
        }
    }
});
