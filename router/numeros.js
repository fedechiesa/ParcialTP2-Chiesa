import { Router } from "express";
import ControladorNumeros from "../controller/numeros.js";

export default class RouterNumeros {
  constructor() {
    this.controlador = new ControladorNumeros();
    this.router = Router();
  }

  start() {
    this.router.post("/entrada", this.controlador.ingresarNumero);

    this.router.get("/entrada", this.controlador.obtenerTodos);

    this.router.get("/promedio", this.controlador.obtenerPromedio);

    this.router.get("/minmax", this.controlador.obtenerMinMax);

    this.router.get("/cantidad", this.controlador.obtenerCantidad);

    return this.router;
  }
}
