let year = parseInt(prompt("Nhập vào năm cần kiểm tra:"));

let namnhuan = false;

if(year % 400 == 0) {
    namnhuan = true;
} else {
    if(year % 4 == 0 && year % 100 != 0) {
        namnhuan = true;
    }
    else {
        namnhuan = false;
    }
}

if(namnhuan) {
    alert(year + ": năm nhuận");
} else {
    alert(year + ": năm không nhuận");
}