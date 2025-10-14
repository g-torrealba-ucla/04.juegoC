export default class Cl_vEquipo {
    constructor() {
        this._controlador = null;
        this.inCedula1 = document.getElementById("integrantesForm_inCedula1");
        this.inCedula2 = document.getElementById("integrantesForm_inCedula2");
        this.btRegistrar = document.getElementById("mainForm_btRegistrar");
        if (!this.inCedula1 || !this.inCedula2)
            throw new Error("No se encontraron elementos... ÉXITO");
        this.btRegistrar.onclick = () => {
            if (!this.controlador)
                throw new Error("No hay controlador");
            this.controlador.registrarIntegrantes({
                integrantes: { cedula1: this.cedula1, cedula2: this.cedula2 },
                callback: (error) => {
                    if (error)
                        alert(error);
                    else
                        alert("Integrantes registrados");
                },
            });
        };
    }
    set controlador(controlador) {
        this._controlador = controlador;
    }
    get controlador() {
        return this._controlador;
    }
    get cedula1() {
        return +this.inCedula1.value;
    }
    get cedula2() {
        return +this.inCedula2.value;
    }
}
