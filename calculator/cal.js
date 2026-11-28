const previousOperandText = document.getElementById('previous-operand');
const currentOperandText = document.getElementById('current-operand');
const buttonsContainer = document.querySelector('.buttons');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;

function updateDisplay() {
    currentOperandText.innerText = currentOperand;
    if (operation != null) {
        previousOperandText.innerText = `${previousOperand} ${operation}`;
    } else {
        previousOperandText.innerText = '';
    }
}

function appendNumber(number) {
    // Prevent multiple decimal points
    if (number === '.' && currentOperand.includes('.')) return;

    // Replace initial '0' unless typing a decimal
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
    } else {
        currentOperand += number;
    }
}

function chooseOperation(selectedOperation) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = selectedOperation;
    previousOperand = currentOperand;
    currentOperand = '';
}

function compute() {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    let computation;
    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert("Cannot divide by zero");
                clear();
                return;
            }
            computation = prev / current;
            break;
        default:
            return;
    }

    // Round to avoid floating-point issues like 0.1 + 0.2 = 0.30000000000000004
    currentOperand = Math.round(computation * 100000000) / 100000000;
    currentOperand = currentOperand.toString();
    operation = undefined;
    previousOperand = '';
}

function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
}

function deleteDigit() {
    if (currentOperand === '0') return;
    currentOperand = currentOperand.slice(0, -1);
    if (currentOperand === '' || currentOperand === '-') {
        currentOperand = '0';
    }
}

// Event Delegation: One listener on the container handles all button clicks
buttonsContainer.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;

    if (button.dataset.number !== undefined) {
        appendNumber(button.dataset.number);
    } else if (button.dataset.operator !== undefined) {
        chooseOperation(button.dataset.operator);
    } else if (button.dataset.action === 'equals') {
        compute();
    } else if (button.dataset.action === 'clear') {
        clear();
    } else if (button.dataset.action === 'delete') {
        deleteDigit();
    }

    updateDisplay();
});