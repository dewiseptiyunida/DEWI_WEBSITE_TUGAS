/*kalkulator input*/
var angka1 = document.getElementById("angka1");
            var angka2 = document.getElementById("angka2");
            var hasil = document.getElementById("hasil");

            function hitung(value) {
                var angka1Value = parseFloat(angka1.value);
                var angka2Value = parseFloat(angka2.value);
                
                if (isNaN(angka1Value) || isNaN(angka2Value)) {
                    hasil.innerHTML = "Input angka yang valid";
                    return;
                }

                var proses;
                switch (value) {
                    case "+":
                        proses = angka1Value + angka2Value;
                        hasil.innerHTML = proses;
                        break;

                    case "-":
                        proses = angka1Value - angka2Value;
                        hasil.innerHTML = proses;
                        break;
                    
                    case "/":
                        if (angka2Value === 0) {
                            hasil.innerHTML = "Tidak bisa dengan 0";
                        } else {
                            proses = angka1Value / angka2Value;
                            hasil.innerHTML = proses;
                        }
                        break;

                    case "*":
                        proses = angka1Value * angka2Value;
                        hasil.innerHTML = proses;
                        break;
                }
            }

/*kalkulator besar*/
let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("#kalkulatorbesar button");

let displayString = "";
let calcString = "";

let arr = Array.from(buttons);
arr.forEach((button) => {
    button.addEventListener("click", (e) => {
        let value = e.target.innerHTML;

        if (value == "=") {
            try {
                let result = eval(calcString);
                displayString = result.toString();
                calcString = result.toString();
            } catch {
                displayString = "Error";
                calcString = "";
            }
            input.value = displayString;
        } else if (value == "AC") {
            displayString = "";
            calcString = "";
            input.value = displayString;
        }  else if (value == "DEL") {
            displayString = displayString.slice(0, -1);
            calcString = calcString.slice(0, -1);
            input.value = displayString;
        } else if (value == "x") {
            displayString += "x";
            calcString += "*";
            input.value = displayString;
        } else if (value == "÷") {
            displayString += "÷";
            calcString += "/";
            input.value = displayString;
        } else {
            displayString += value;
            calcString += value;
            input.value = displayString;
        }
    });
});

/*pop-up*/
window.confirm("Selamat Datang di Kalkulator Nida!");