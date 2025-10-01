let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

const average = (arr) => {
    if (arr.length === 0) return 'Не передали числа'
    let sum = 0;
    let count = 0;

    for (const num of arr) {
        if (num % 2 === 0) {
            sum += num;
            count++;
        }
    }
    return sum / count
}

console.log(average(arr));
