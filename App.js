let displayValue = document.getElementById("h1-span")

let count = 0

function Increament() {
    displayValue, innerHTML = ''
    count++
    displayValue.innerHTML = count
}

function decreament() {

    if (count == 0) {
        count = 0
        alert("first increase the value")
    } else {
        count--
        displayValue.innerHTML = count
    }
}

function reset() {
    count = 0
    displayValue.innerHTML = count

}