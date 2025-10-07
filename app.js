// Mock Currency Data
const rates = {
    USD: 1,
    EUR: 0.91,
    INR: 83,
    GBP: 0.79,
    JPY: 148
};

const fromSelect = document.getElementById('from_currency');
const toSelect = document.getElementById('to_currency');
const amountInput = document.getElementById('amount');
const convertBtn = document.getElementById('convert_button');
const swapBtn = document.getElementById('swap_button');
const resultArea = document.getElementById('conversion_result').querySelector('p');
const rateDisplay = document.getElementById('rate_display');

// Populate dropdowns
for (let currency in rates) {
    let option1 = document.createElement('option');
    option1.value = currency;
    option1.text = currency;
    fromSelect.appendChild(option1);

    let option2 = document.createElement('option');
    option2.value = currency;
    option2.text = currency;
    toSelect.appendChild(option2);
}

// Default selections
fromSelect.value = 'USD';
toSelect.value = 'EUR';

// Convert function
convertBtn.addEventListener('click', () => {
    let amount = parseFloat(amountInput.value);
    if (isNaN(amount) || amount < 0) {
        alert('Please enter a valid amount!');
        return;
    }

    const fromRate = rates[fromSelect.value];
    const toRate = rates[toSelect.value];

    const converted = (amount / fromRate) * toRate;
    resultArea.innerText = `${amount} ${fromSelect.value} = ${converted.toFixed(2)} ${toSelect.value}`;
    rateDisplay.innerText = `1 ${fromSelect.value} = ${(toRate / fromRate).toFixed(4)} ${toSelect.value}`;
});

// Swap currencies
swapBtn.addEventListener('click', () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
});
