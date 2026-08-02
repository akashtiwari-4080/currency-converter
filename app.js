// ===============================
// API URL
// ===============================

const BASE_URL = "https://open.er-api.com/v6/latest";

// ===============================
// Select Elements
// ===============================

const dropdowns = document.querySelectorAll("select");

const fromCurr = document.querySelector(".from select");

const toCurr = document.querySelector(".to select");

const amountInput = document.querySelector(".amount input");

const msg = document.querySelector(".msg");

const rateText = document.querySelector(".rate");

const convertBtn = document.querySelector("#convert-btn");

const swapBtn = document.querySelector(".swap");

// ===============================
// Populate Currency Dropdowns
// ===============================

for (let select of dropdowns) {

    for (let currCode in countryList) {

        const option = document.createElement("option");

        option.value = currCode;

        option.innerText = currCode;

        if (select.name === "from" && currCode === "USD") {

            option.selected = true;

        }

        if (select.name === "to" && currCode === "INR") {

            option.selected = true;

        }

        select.appendChild(option);

    }

    select.addEventListener("change", (e) => {

        updateFlag(e.target);

        updateExchangeRate();

    });

}

// ===============================
// Update Flag
// ===============================

function updateFlag(element) {

    const countryCode = countryList[element.value];

    const img = element.parentElement.querySelector("img");

    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;

}

// ===============================
// Convert Currency
// ===============================

async function updateExchangeRate() {

    let amount = Number(amountInput.value);

    if (amount <= 0 || isNaN(amount)) {

        amount = 1;

        amountInput.value = 1;

    }

    msg.innerText = "Converting...";

    rateText.innerText = "";

    try {

        const response = await fetch(`${BASE_URL}/${fromCurr.value}`);

        if (!response.ok) {

            throw new Error("Network Error");

        }

        const data = await response.json();

        const rate = data.rates[toCurr.value];

        const finalAmount = amount * rate;

        msg.innerText =
            `${amount.toFixed(2)} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

        rateText.innerText =
            `1 ${fromCurr.value} = ${rate.toFixed(4)} ${toCurr.value}`;

    }

    catch (error) {

        console.error(error);

        msg.innerText = "Unable to fetch exchange rate.";

        rateText.innerText = "";

    }

}

// ===============================
// Convert Button
// ===============================

convertBtn.addEventListener("click", (e) => {

    e.preventDefault();

    updateExchangeRate();

});

// ===============================
// Swap Currency
// ===============================

swapBtn.addEventListener("click", () => {

    const temp = fromCurr.value;

    fromCurr.value = toCurr.value;

    toCurr.value = temp;

    updateFlag(fromCurr);

    updateFlag(toCurr);

    updateExchangeRate();

});

// ===============================
// Auto Convert when Amount Changes
// ===============================

amountInput.addEventListener("input", () => {

    if (amountInput.value !== "") {

        updateExchangeRate();

    }

});

// ===============================
// On Page Load
// ===============================

window.addEventListener("load", () => {

    updateFlag(fromCurr);

    updateFlag(toCurr);

    updateExchangeRate();

});