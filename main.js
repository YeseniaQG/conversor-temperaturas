function obtenerValor(){
    let valor=0;
    entrada=prompt("Introduce en grados °C la temperatura que deseas convertir: ");
    valor = parseFloat(entrada);
    return valor;
};

function validarNumber(valor){
    if (Number.isInteger(valor)) {
        return true;
    } else {
        console.log("El valor no es un número entero. Vuelve a intentarlo.")
        return false;
    }
};

function validarLimite(valor){
    if (valor<-273.15 || valor) {
        
    }
};

function conversorDeUnidades(valor){
    let tempFar=0;
    let tempKev=0;
    tempKev=valor+273.15;
    tempFar=(valor*(9/5)+32);
    return [tempKev,tempFar];
};

function imprimirResultados(listaDeConversiones){
    console.log(`Grados Kelvin: ${listaDeConversiones[0]}`);
    console.log(`Grados Fahrenheit: ${listaDeConversiones[1]}`);
};

function validarCiclo(){

};


function appConvertor(){
    valor=obtenerValor();
    condicion=validarNumber(valor);
    while(!condicion){
        valor=obtenerValor();
        condicion=validarNumber(valor);
    };
    listaDeConversiones=conversorDeUnidades(valor);
    imprimirResultados(listaDeConversiones);
};

appConvertor();