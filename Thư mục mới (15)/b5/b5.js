let a = prompt("Nhập số a:");
let b = prompt("Nhập số b:");

let numA = Number(a);
let numB = Number(b);

if (isNaN(numA) || isNaN(numB)) {
    console.log("Không hợp lệ");
} else {
    let result = 1;
    
    if (numB === 0) {
        result = 1;
    } else if (numB > 0) {
        for (let i = 1; i <= numB; i++) {
            result *= numA;
        }
    } else {
        for (let i = 1; i <= -numB; i++) {
            result *= numA;
        }
        result = 1 / result;
    }
    
    console.log(result);
}

