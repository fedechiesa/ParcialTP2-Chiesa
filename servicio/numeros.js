import NumerosMem from "../model/DAOs/numerosMem.js";

export default class ServicioNumeros {
  constructor() {
    this.repo = new NumerosMem();
  }

  async agregar(valor) {
  const s = typeof valor === 'string' ? valor.trim().replace(',', '.') : valor;
  const n = Number(s);
  if (isNaN(n)) throw new Error('Debe ingresar un número válido');
  return await this.repo.agregarNumero(n);
}


  async listar() {
    return await this.repo.obtenerTodos();
  }

  async cantidad() {
    const all = await this.repo.obtenerTodos();
    return all.length;
  }

  async promedio() {
    const all = await this.repo.obtenerTodos();
    if (!all.length) return 0;
    const suma = all.reduce((acc, v) => acc + v, 0);
    return suma / all.length;
  }

  async minmax() {
    const all = await this.repo.obtenerTodos();
    if (!all.length) return { min: null, max: null };
    const { min, max } = all.reduce(
      (acc, v) => ({
        min: v < acc.min ? v : acc.min,
        max: v > acc.max ? v : acc.max,
      }),
      { min: all[0], max: all[0] }
    );
    return { min, max };
  }
}
