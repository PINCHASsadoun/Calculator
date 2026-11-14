const inputScreen = document.getElementById('input');
const outputScreen = document.getElementById('output');
const buttons = document.querySelectorAll('#keypad button');

inputScreen.addEventListener('input', () => {
    inputScreen.value = inputScreen.value.replace(/[^0-9+\-*/.²]/g, '');
    updateLivePreview();
});

inputScreen.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        commitResult();
    }
});

inputScreen.addEventListener('blur', () => {

    setTimeout(() => {
        inputScreen.focus();
    }, 0);

});

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const val = button.dataset.val;

        if (val === 'backspace') {
            inputScreen.value = inputScreen.value.slice(0, -1);
            updateLivePreview();
            return;
        }

        if (val === '=') {
            commitResult();
            return;
        }

        if (val === 'clear') {
            inputScreen.value = ''
            outputScreen.textContent = ''
            return;
        }

        if (val === 'lol') {
            window.open('https://www.youtube.com/watch?v=SIaFtAKnqBU',
                '_blank',
                'noopener, noreferrer');
        }

        inputScreen.value += val;
        updateLivePreview();

    });
});

function updateLivePreview() {
    const expr = inputScreen.value;
    const parts = inputScreen.value.split(/([+\-*/²])/);

    if (parts.length !== 3 ||
        parts[0] === '' ||
        parts[0] === '.') {
        outputScreen.textContent = '';
        return;
    }

    if (parts[1] === '²' &&
        parts[2] !== '') {
        outputScreen.textContent = '';
        return;
    } else if (
        parts[1] !== '²' && (
            parts[2] === '' ||
            parts[2] === '.')) {
        outputScreen.textContent = '';
        return;
    }

    const a = Number(parts[0])
    const op = parts[1]
    const b = Number(parts[2])
    if (isNaN(a) || isNaN(b)) {
        outputScreen.textContent = '';
        return;
    }
    let result;

    switch (op) {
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