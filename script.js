let display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentInput;
    display.classList.remove('error');
}

function clearDisplay() {
    currentInput = '0';
    shouldResetDisplay = false;
    updateDisplay();
}

function appendToDisplay(value) {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    if (currentInput === '0' && value !== '.') {
        currentInput = value;
    } else {
        currentInput += value;
    }
    
    updateDisplay();
}

function showError(message) {
    currentInput = message;
    display.classList.add('error');
    display.textContent = currentInput;
    shouldResetDisplay = true;
}

function somar(a, b) { return a + b; }
function subtrair(a, b) { return a - b; }
function multiplicar(a, b) { return a * b; }
function dividir(a, b) {
    if (b === 0) throw new Error("Divisão por zero");
    return a / b;
}
function potencia(a, b) { return Math.pow(a, b); }
function raiz(a) {
    if (a < 0) throw new Error("Raiz de número negativo");
    return Math.sqrt(a);
}
function porcentagem(a, b) { return (a * b) / 100; }

function parseExpression(expr) {
    expr = expr.replace(/,/g, '.');
    
    // Raiz quadrada
    if (expr.includes('√')) {
        const match = expr.match(/√(\d+\.?\d*)/);
        if (match) {
            const num = parseFloat(match[1]);
            return raiz(num);
        }
    }
    
    // Potência
    if (expr.includes('^')) {
        const parts = expr.split('^');
        if (parts.length === 2) {
            const base = parseFloat(parts[0]);
            const exp = parseFloat(parts[1]);
            return potencia(base, exp);
        }
    }
    
    // Porcentagem
    if (expr.includes('%')) {
        const match = expr.match(/(\d+\.?\d*)\s*%/);
        if (match) {
            const num = parseFloat(match[1]);
            return num / 100;
        }
        
        const percentMatch = expr.match(/(\d+\.?\d*)\s*\*\s*(\d+\.?\d*)\s*%/);
        if (percentMatch) {
            const a = parseFloat(percentMatch[1]);
            const b = parseFloat(percentMatch[2]);
            return porcentagem(a, b);
        }
    }
    
    // Operações básicas
    expr = expr.replace(/×/g, '*');
    
    try {
        // Validação de segurança
        if (!/^[0-9+\-*/.() ]+$/.test(expr)) {
            throw new Error("Expressão inválida");
        }
        
        const result = Function('"use strict"; return (' + expr + ')')();
        
        if (!isFinite(result)) {
            throw new Error("Resultado inválido");
        }
        
        return result;
    } catch (e) {
        throw new Error("Erro no cálculo");
    }
}

function calculate() {
    try {
        const result = parseExpression(currentInput);
        currentInput = result.toString();
        
        // Limitar casas decimais
        if (currentInput.includes('.')) {
            const num = parseFloat(currentInput);
            currentInput = num.toFixed(8).replace(/\.?0+$/, '');
        }
        
        shouldResetDisplay = true;
        updateDisplay();
    } catch (error) {
        showError(error.message);
    }
}

// Suporte a teclado
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+') {
        appendToDisplay('+');
    } else if (key === '-') {
        appendToDisplay('-');
    } else if (key === '*') {
        appendToDisplay('*');
    } else if (key === '/') {
        event.preventDefault();
        appendToDisplay('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === '%') {
        appendToDisplay('%');
    }
});

// Inicialização
updateDisplay();