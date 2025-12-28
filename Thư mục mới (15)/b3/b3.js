let n = prompt("Nhập số nguyên:");

let num = Number(n);

if (isNaN(num) || !Number.isInteger(num)) {
    console.log("Số không hợp lệ");
} else {
    let str = n.toString();
    let reversedStr = "";
    
    for (let i = str.length - 1; i >= 0; i--) {
        reversedStr += str[i];
    }
    
    if (str === reversedStr) {
        console.log("Là số đối xứng");
    } else {
        console.log("Không phải số đối xứng");
    }
}

