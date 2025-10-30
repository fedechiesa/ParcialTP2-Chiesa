import ServicioNumeros from "../servicio/numeros.js";

export default class ControladorNumeros {
  constructor() {
    this.servicio = new ServicioNumeros();
  }

  ingresarNumero = async (req, res) => {
    console.log('POST /numeros/entrada body:', req.body, 'typeof numero:', typeof req.body?.numero);

    try {
      const { numero } = req.body;
      const numeroGuardado = await this.servicio.agregar(numero);
      res.status(201).json({ data: numeroGuardado });
    } catch (error) {
      console.error("error ingresarNumero", error.message);
      res.status(400).json({ error: error.message });
    }
  };

  obtenerTodos = async (req, res) => {
    try {
      const numeros = await this.servicio.listar();
      res.status(200).json({ numeros });
    } catch (e) {
      console.error("error obtenerTodos", e);
      res.status(500).json({ error: "Error interno" });
    }
  };

  obtenerPromedio = async (req, res) => {
    try {
      const promedio = await this.servicio.promedio();
      res.status(200).json({ promedio });
    } catch (e) {
      console.error("error obtenerPromedio", e);
      res.status(500).json({ error: "Error interno" });
    }
  };

  obtenerMinMax = async (req, res) => {
    try {
      const { min, max } = await this.servicio.minmax();
      res.status(200).json({ min, max });
    } catch (e) {
      console.error("error obtenerMinMax", e);
      res.status(500).json({ error: "Error interno" });
    }
  };

  obtenerCantidad = async (req, res) => {
    try {
      const cantidad = await this.servicio.cantidad();
      res.status(200).json({ cantidad });
    } catch (e) {
      console.error("error obtenerCantidad", e);
      res.status(500).json({ error: "Error interno" });
    }
  };
}
