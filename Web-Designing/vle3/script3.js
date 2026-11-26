let test = document.getElementById("input");
let uppercase = document.getElementById("uppercase");

uppercase.addEventListener("click", function() {
    let test2 = test.value;
    test.value = test2.toUpperCase();

    document.getElementById("result").innerText = 
        `Kết quả: ${test.value}`;
})