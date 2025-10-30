export default class NumerosMem {
  constructor() {
    this.numeros = [];
  }

  async obtenerTodos() {
    try {
      return this.numeros;
    } catch (e) {
      console.error('error obtenerTodos (DAO)', e);
      return [];
    }
  }

  async agregarNumero(n) {
    try {
      this.numeros.push(n);
      return n;
    } catch (e) {
      console.error('error agregarNumero (DAO)', e);
      return null;
    }
  }
}

