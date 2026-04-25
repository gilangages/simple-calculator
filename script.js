const tombolAngka = document.querySelectorAll(".angka");
const tombolOperator = document.querySelectorAll(".operator");
const tombolSamaDengan = document.querySelector(".sama-dengan");
const tombolClear = document.querySelector(".clear");
const layarHasil = document.querySelector(".result");
const tombolDesimal = document.querySelector(".desimal");

let angkaPertama = "";
let angkaKedua = "";
let hasil = "";
let operasi = "";

function tambah(a, b) {
  return a + b;
}

function kurang(a, b) {
  return a - b;
}

function kali(a, b) {
  return a * b;
}

function bagi(a, b) {
  return a / b;
}

function operate(operasi, num1, num2) {
  const number1 = Number(num1);
  const number2 = Number(num2);

  switch (operasi) {
    case "+":
      return tambah(number1, number2);

    case "-":
      return kurang(number1, number2);

    case "*":
      return kali(number1, number2);

    case "/":
      return bagi(number1, number2);
  }
}

function updateLayar() {
  layarHasil.textContent = `${angkaPertama} ${operasi} ${angkaKedua}`;
}

tombolAngka.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    if (operasi === "") {
      angkaPertama += tombol.textContent;
    } else {
      angkaKedua += tombol.textContent;
    }
    updateLayar();
  });
});

tombolOperator.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    if (angkaPertama !== "") {
      operasi = tombol.textContent;
      updateLayar();
    }
  });
});

tombolSamaDengan.addEventListener("click", () => {
  if (angkaPertama !== "" && angkaKedua !== "" && operasi !== "") {
    let jawaban = operate(operasi, angkaPertama, angkaKedua);

    angkaPertama = jawaban.toString();
    operasi = "";
    angkaKedua = "";

    updateLayar();
  }
});

tombolClear.addEventListener("click", () => {
  angkaPertama = "";
  angkaKedua = "";
  operasi = "";
  updateLayar();
});

tombolDesimal.addEventListener("click", () => {
  if (operasi === "") {
    if (!angkaPertama.includes(".")) {
      angkaPertama += ".";
    }
  } else {
    if (!angkaKedua.includes(".")) {
      angkaKedua += ".";
    }
  }
  updateLayar();
});
