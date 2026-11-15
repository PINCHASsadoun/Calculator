const inputScreen = document.getElementById('input');
const outputScreen = document.getElementById('output');
const buttons = document.querySelectorAll('#keypad button');

inputScreen.addEventListener('input', () => {
    inputScreen.value = inputScreen.value.replace(/[^0-9+\-*/.²]/g, '');
    updateLivePreview();
});

inputScreen.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return

    event.preventDefault();
    commitResult();    
});

inputScreen.addEventListener('blur', () => {
    setTimeout(() => {
        inputScreen.focus();
    }, 0);
});

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.dataset.val;

        if (value === 'backspace') {
            inputScreen.value = inputScreen.value.slice(0, -1);
            updateLivePreview();

            return;
        }

        if (value === '=') return commitResult();

        if (value === 'clear') {
            inputScreen.value = ''
            outputScreen.textContent = ''
            
            return;
        }

        if (value === 'lol') {
            window.open('https://www.youtube.com/watch?v=SIaFtAKnqBU',
                '_blank',
                'noopener, noreferrer');
        }

        inputScreen.value += value;
        updateLivePreview();

    });
});

function updateLivePreview() {
    const parts = inputScreen.value.split(/([+\-*/²])/);

    const checkLengthAndThreeParts = parts.length !== 3 || parts[0] === '' || parts[0] === '.';
    const checkPowerSyntax = parts[1] === '²' && parts[2] !== '';
    const checkCapatibleOperator = parts[1] !== '²' && (parts[2] === '' || parts[2] === '.');
    const checkNumberRegularity = isNaN(a) || isNaN(b);

    if (checkLengthAndThreeParts ||
        checkPowerSyntax ||
        checkCapatibleOperator ||
        checkNumberRegularity) {
        return outputScreen.textContent = '';
    }

    const a = Number(parts[0]);
    const operator = parts[1];
    const b = Number(parts[2]);

    let result;

    switch (operator) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if (b === 0) {
                outputScreen.textContent = 'error';
                return;
            } else {
                result = a / b;
                break;
            }
        case '²':
            result = a * a;
            break;
    }

    return outputScreen.textContent = result;
}

function commitResult() {
    if (outputScreen.textContent !== '' &&
        outputScreen.textContent !== 'error') {
        inputScreen.value = outputScreen.textContent;
        outputScreen.textContent = '';
    }
}