
/* PRIME CHECKER */
function isPrime(number) {
    if (number <= 1) return false;
    if (number === 2) return true;
    if (number % 2 === 0) return false;

    let sqrtNum = Math.sqrt(number);
    for (let i = 3; i <= sqrtNum; i += 2) {
        if (number % i === 0) return false;
    }
    return true;
}

function checkPrime() {
    let num = parseInt(document.getElementById("numberInput").value);

    if (isNaN(num)) {
        document.getElementById("primeOutput").innerHTML = "Please enter a valid number!";
        return;
    }

    if (isPrime(num)) {
        document.getElementById("primeOutput").innerHTML = num + " is a prime number ";
    } else {
        document.getElementById("primeOutput").innerHTML = num + " is not a prime number ";
    }
}

