const arr = [1, 2, 3, 4, 5, 6];

function sumArray(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum;
}

console.log("Сума всіх значень:", sumArray(arr));