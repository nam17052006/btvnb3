let n = +prompt("Nhập số nguyên:");

if (n < 2) {
    console.log("Không phải là số nguyên tố");
} else {
    let isPrime = true;
    
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }
    
    if (isPrime) {
        console.log("Là số nguyên tố");
    } else {
        console.log("Không phải là số nguyên tố");
    }
}

