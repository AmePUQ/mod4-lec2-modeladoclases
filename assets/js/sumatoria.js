// Ejercicio 3: Sumatoria

class Sumatoria {
  constructor(base) {
    this.base = base;
    this.numero = base;
    this.total = 0;

    document.getElementById("resultadoSumatoria").innerHTML =
      "Número base generado: " + this.base + "<br>";
  }

  sumar() {
    this.total = this.total + this.numero;

    document.getElementById("resultadoSumatoria").innerHTML +=
      "Sumando " + this.numero + " - Total: " + this.total + "<br>";

    this.numero++;
  }
}

let numeroAleatorio = Math.floor(Math.random() * 10) + 1;

let suma = new Sumatoria(numeroAleatorio);

let boton = document.getElementById("btnSumar");

boton.addEventListener("click", function() {
  suma.sumar();
});