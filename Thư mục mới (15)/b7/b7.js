let n = +prompt("Nhập số n:");

if (isNaN(n) || n < 1 || !Number.isInteger(n)) {
    console.log("Không hợp lệ");
} else {
    let result = "";
    
    if (n === 1) {
        result = "1";
    } else if (n >= 2) {
        let f0 = 1;
        let f1 = 1;
        result = "1 1";
        
        for (let i = 2; i < n; i++) {
            let f2 = f0 + f1;
            result += " " + f2;
            f0 = f1;
            f1 = f2;
        }
    }
    
    console.log(result);
}

