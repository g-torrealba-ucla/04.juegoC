import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vEquipo {
  private _controlador: Cl_controlador | null = null;
  public inCedula1: HTMLInputElement;
  public inCedula2: HTMLInputElement;
  public btRegistrar: HTMLButtonElement;
  constructor() {
    this.inCedula1 = document.getElementById(
      "integrantesForm_inCedula1"
    ) as HTMLInputElement;
    this.inCedula2 = document.getElementById(
      "integrantesForm_inCedula2"
    ) as HTMLInputElement;
    this.btRegistrar = document.getElementById(
      "mainForm_btRegistrar"
    ) as HTMLButtonElement;
    if (!this.inCedula1 || !this.inCedula2)
      throw new Error("No se encontraron elementos... ÉXITO");
    this.btRegistrar.onclick = () => {
      if (!this.controlador) throw new Error("No hay controlador");
      this.controlador.registrarIntegrantes({
        integrantes: { cedula1: this.cedula1, cedula2: this.cedula2 },
        callback: (error: string) => {
          if (error) alert(error);
          else alert("Integrantes registrados");
        },
      });
    };
  }
  set controlador(controlador: Cl_controlador) {
    this._controlador = controlador;
  }
  get controlador(): Cl_controlador | null {
    return this._controlador;
  }
  get cedula1() {
    return +this.inCedula1.value;
  }
  get cedula2() {
    return +this.inCedula2.value;
  }
}
