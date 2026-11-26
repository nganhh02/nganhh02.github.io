let time = document.getElementById("time");
let time2 = document.getElementById("time2");

time.addEventListener("click", function() {
    let now = new Date();
    let time3 = now.toLocaleString("vi-VN");
    time2.innerText = time3;
});