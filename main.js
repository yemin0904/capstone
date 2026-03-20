const lottoNumbersContainer = document.querySelector('.lotto-numbers');
const generateBtn = document.getElementById('generate');
const bgSelect = document.getElementById('bg-select');

function generateNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

function displayNumbers(numbers) {
    lottoNumbersContainer.innerHTML = '';
    for (const number of numbers) {
        const lottoBall = document.createElement('div');
        lottoBall.textContent = number;
        lottoNumbersContainer.appendChild(lottoBall);
    }
}

function handleGenerate() {
    const numbers = generateNumbers();
    displayNumbers(numbers);
}

function changeBackground(theme) {
    document.body.className = theme === 'default' ? '' : theme;
    localStorage.setItem('lotto-bg', theme);
}

bgSelect.addEventListener('change', (e) => {
    changeBackground(e.target.value);
});

generateBtn.addEventListener('click', handleGenerate);

// Initialize background
const savedBg = localStorage.getItem('lotto-bg') || 'default';
bgSelect.value = savedBg;
changeBackground(savedBg);

// Initial generation
handleGenerate();
