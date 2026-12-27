function calculateTotal(amount, months) {
    return amount * months;
}

function calculateAverage(total, members) {
    return total / members;
}

console.log(calculateTotal(5000, 3));
console.log(calculateAverage(15000, 3));