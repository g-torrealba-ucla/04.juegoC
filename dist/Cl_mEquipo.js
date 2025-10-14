import dtCedulas from "./_dtCedulas.js";
export default class Cl_mEquipo {
    constructor({ cedula1, cedula2 }) {
        this._cedula1 = 0;
        this._cedula2 = 0;
        this.cedula1 = cedula1;
        this.cedula2 = cedula2;
    }
    set cedula1(value) {
        this._cedula1 = +value;
    }
    get cedula1() {
        return this._cedula1;
    }
    set cedula2(value) {
        this._cedula2 = +value;
    }
    get cedula2() {
        return this._cedula2;
    }
    checkDatos() {
        if (!dtCedulas.includes(this.cedula1))
            return { error: "cedula1", atributo: "No existe la cedula1" };
        if (!dtCedulas.includes(this.cedula2))
            return { error: "cedula2", atributo: "No existe la cedula2" };
        return { error: false, atributo: "" };
    }
    cedulaEnEquipo(integrantes) {
        if ([this.cedula1, this.cedula2].includes(integrantes.cedula1))
            return "cedula1";
        if ([this.cedula1, this.cedula2].includes(integrantes.cedula2))
            return "cedula2";
        return false;
    }
    toJSON() {
        return {
            cedula1: this.cedula1,
            cedula2: this.cedula2,
        };
    }
}
