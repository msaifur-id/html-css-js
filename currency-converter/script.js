const converterForm = document.getElementById('converter-form');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const amountInput = document.getElementById('amount');
const resultDiv = document.getElementById('result');
const swapBtn = document.getElementById('swap-btn');




window.addEventListener('load', fetchCurrencies);
converterForm.addEventListener('submit', convertCurrency);
amountInput.addEventListener('input', formatNumber);

function formatNumber(e) {
    let value = e.target.value;

    // Hapus semua karakter selain angka
    value = value.replace(/\D/g, '');

    if (!value) {
        e.target.value = '';
        return;
    }

    // Format ke ribuan dengan titik
    const formatted = new Intl.NumberFormat('id-ID').format(value);

    e.target.value = formatted;
}


async function fetchCurrencies() {
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
    const data = await response.json();
    const currencyOptions = Object.keys(data.rates);

    console.log(data); // Check the structure of the data

    // Populate dropdowns with currency options
    currencyOptions.forEach(currency => {
        const option1 = document.createElement('option');
        option1.value = currency;
        option1.textContent = currency;
        fromCurrency.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = currency;
        option2.textContent = currency;
        toCurrency.appendChild(option2);
    }); 
}

async function convertCurrency(e) {
    e.preventDefault();

    const from = fromCurrency.value;
    const to = toCurrency.value;
    const rawAmount = amountInput.value.replace(/\./g, '');
    const amount = parseFloat(rawAmount);

    if (isNaN(amount) || amount <= 0) {
        resultDiv.textContent = 'Please enter a valid amount.';
        return;
    }

    try {
        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${from}`
        );

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        const rate = data.rates[to];

        if (!rate) {
            resultDiv.textContent = 'Conversion rate not available.';
            return;
        }

        const convertedAmount = (amount * rate).toFixed(2);

        resultDiv.textContent =
            `${amount} ${from} = ${convertedAmount} ${to}`;

    } catch (error) {
        console.error('Error:', error);
        resultDiv.textContent = 'Error fetching conversion rate.';
    }
}


function swapCurrencies() {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
}


swapBtn.addEventListener('click', swapCurrencies);
