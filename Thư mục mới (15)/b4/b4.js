let str = prompt("Nhập chuỗi:");
let search = prompt("Nhập ký tự cần tìm kiếm:");

let found = false;

for (let i = 0; i < str.length; i++) {
    if (str[i] === search) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Tồn tại từ cần tìm kiếm");
} else {
    console.log("Không tồn tại từ cần tìm kiếm");
}

