let number = 5674;

function calculateDigitProduct(num) {
    let result = 1;
    let numStr = String(num);
    
    for (let i = 0; i < numStr.length; i++) {
        result *= Number(numStr[i]);
    }
    
    return result;
}

console.log("Результат:", calculateDigitProduct(number));