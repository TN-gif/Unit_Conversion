/*
1 meter = 3.280839895 feet
1 liter = 0.2642 gallon
1 kilogram = 2.2046 pound
*/
const conversionFirst = document.getElementById("showcase1")
const conversionSecond = document.getElementById("showcase2")
const conversionThird = document.getElementById("showcase3")

const inputEl = document.getElementById("number-input")

function meterToFeet(meter) {
    let feet = meter * 3.280839895
    return feet.toFixed(3)
}

function feetToMeter(feet) {
    let meter = feet / 3.280839895
    return meter.toFixed(3)
}

function literToGallon(liter) {
    let gallon = liter * 0.2642
    return gallon.toFixed(3)
}

function gallonToLiter(gallon) {
    let liter = gallon / 0.2642
    return liter.toFixed(3)
}

function kilogramToPound(kilogram) {
    let pound = kilogram * 2.2046
    return pound.toFixed(3)
}

function poundToKilogram(pound) {
    let kilogram = pound / 2.2046
    return kilogram.toFixed(3)
}

const btnEl = document.getElementById("btn-convert")
btnEl.addEventListener("click", function () {
    let inputNumber = +(inputEl.value)
    conversionFirst.textContent = `${inputNumber} meters = ${meterToFeet(inputNumber)} feet | ${inputNumber} feet = ${feetToMeter(inputNumber)} meters`
    conversionSecond.textContent= `${inputNumber} liters = ${literToGallon(inputNumber)} gallons | ${inputNumber} gallons = ${gallonToLiter(inputNumber)} liters`
    conversionThird.textContent = `${inputNumber} kilograms = ${kilogramToPound(inputNumber)} pounds | ${inputNumber} pounds = ${poundToKilogram(inputNumber)} kilograms`
})