import dtCedulas from "./_dtCedulas.js";
import type { iIntegrantes } from "./Cl_mEquipos.ts";
export default class Cl_mEquipo {
  private _cedula1: number = 0;
  private _cedula2: number = 0;
  constructor({ cedula1, cedula2 }: iIntegrantes) {
    this.cedula1 = cedula1;
    this.cedula2 = cedula2;
  }
  set cedula1(value: number) {
    this._cedula1 = +value;
  }
  get cedula1(): number {
    return this._cedula1;
  }
  set cedula2(value: number) {
    this._cedula2 = +value;
  }
  get cedula2(): number {
    return this._cedula2;
  }
  checkDatos(): { atributo: string; error: string | boolean } {
    if (!dtCedulas.includes(this.cedula1))
      return { error: "cedula1", atributo: "No existe la cedula1" };
    if (!dtCedulas.includes(this.cedula2))
      return { error: "cedula2", atributo: "No existe la cedula2" };
    return { error: false, atributo: "" };
  }
  cedulaEnEquipo(integrantes: iIntegrantes): string | false {
    if ([this.cedula1, this.cedula2].includes(integrantes.cedula1)) return "cedula1";
    if ([this.cedula1, this.cedula2].includes(integrantes.cedula2)) return "cedula2";
    return false;
  }
  toJSON() {
    return {
      cedula1: this.cedula1,
      cedula2: this.cedula2,
    };
  }
}
