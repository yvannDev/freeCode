/**
 * @param {val} return;
 */

const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let current = '';
let resetNext = false;

function updateDisplay(val) {
    display.textContent = val;
    display.classList.remove('flash');
    void display.offsetWidth; 
    display.classList.add('flash');
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        if (!isNaN(action) || action === '.') {
            if (resetNext) {
                current = '';
                resetNext = false;
            }
            if (action === '.' && current.includes('.')) return;
            current += action;
            updateDisplay(current);
        } else if (action === 'clear') {
            current = '';
            updateDisplay('0');
        } else if (action === 'back') {
            current = current.slice(0, -1);
            updateDisplay(current || '0');
        } else if (action === 'percent') {
            if (current) {
                current = (parseFloat(current) / 100).toString();
                updateDisplay(current);
            }
        } else if (['+', '-', '*', '/'].includes(action)) {

            if (current && !/[+\-*/]$/.test(current)) {
                current += action;
                updateDisplay(current);
            }
        } else if (action === '=') {
            try {
                let result = eval(current.replace(/÷/g, '/').replace(/×/g, '*'));
                if (result === undefined) result = 0;
                updateDisplay(result);
                current = result.toString();
                resetNext = true;
            } catch {
                updateDisplay('Erreur');
                current = '';
                resetNext = true;
            }
        }
    });
});

// Animation for display
const style = document.createElement('style');
style.innerHTML = `
.display.flash {
    animation: flashDisplay 0.2s;
}
@keyframes flashDisplay {
    0% {
     background: #393e46; 
     }
    100% { background: #181920; }
}`;
document.head.appendChild(style);
