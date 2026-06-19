// Ejercicio 1: Taxis urbanos

class Taxi {
  constructor(tipo, licencia, uso) {
    this.tipo = tipo;
    this.licencia = licencia;
    this.uso = uso;
  }

  mostrarInfo() {
    console.log("Tipo: " + this.tipo);
    console.log("Licencia: " + this.licencia);
    console.log("Uso: " + this.uso);
  }
}

class TaxiTradicional extends Taxi {
  constructor() {
    super("Taxi tradicional", "A1", "Transportar personas");
    this.techo = "amarillo";
  }

  mostrarInfo() {
    super.mostrarInfo();
    console.log("Techo: " + this.techo);
  }
}

class TaxiParticular extends Taxi {
  constructor(tipo, descripcion) {
    super(tipo, "Clase B", "Transportar personas");
    this.descripcion = descripcion;
  }

  mostrarInfo() {
    super.mostrarInfo();
    console.log("Descripción: " + this.descripcion);
  }
}

class TaxiExpress extends TaxiParticular {
  constructor() {
    super("Taxi Express", "Auto típico");
  }
}

class TaxiPremium extends TaxiParticular {
  constructor() {
    super("Taxi Premium", "Auto de mayor categoría");
  }
}

class TaxiCargo extends Taxi {
  constructor() {
    super("Taxi cargo", "Clase B", "Transportar carga");
  }
}

const taxiTradicional = new TaxiTradicional();
const taxiExpress = new TaxiExpress();
const taxiPremium = new TaxiPremium();
const taxiCargo = new TaxiCargo();

console.log("Ejercicio 1: Taxis urbanos");

taxiTradicional.mostrarInfo();
taxiExpress.mostrarInfo();
taxiPremium.mostrarInfo();
taxiCargo.mostrarInfo();