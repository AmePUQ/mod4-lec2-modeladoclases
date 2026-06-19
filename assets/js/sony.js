// Ejercicio 2: Catálogo Sony Chile

class ProductoSony {
  constructor(nombre, modelo, precio, categoria) {
    this.nombre = nombre;
    this.modelo = modelo;
    this.precio = precio;
    this.categoria = categoria;
  }

  mostrarInfo() {
    console.log("Nombre: " + this.nombre);
    console.log("Modelo: " + this.modelo);
    console.log("Precio: $" + this.precio);
    console.log("Categoría: " + this.categoria);
  }
}

class Televisor extends ProductoSony {
  constructor(nombre, modelo, precio) {
    super(nombre, modelo, precio, "Televisor");
  }
}

class Camara extends ProductoSony {
  constructor(nombre, modelo, precio) {
    super(nombre, modelo, precio, "Cámara");
  }
}

class Audio extends ProductoSony {
  constructor(nombre, modelo, precio) {
    super(nombre, modelo, precio, "Audio");
  }
}

class Consola extends ProductoSony {
  constructor(nombre, modelo, precio) {
    super(nombre, modelo, precio, "Consola");
  }
}

const televisor = new Televisor("Sony Bravia", "XR-55X90L", 899990);
const camara = new Camara("Sony Alpha", "A6400", 999990);
const parlante = new Audio("Parlante Bluetooth", "SRS-XB100", 49990);
const consola = new Consola("PlayStation 5", "PS5", 649990);

console.log("Ejercicio 2: Catálogo Sony Chile");

televisor.mostrarInfo();
camara.mostrarInfo();
parlante.mostrarInfo();
consola.mostrarInfo();