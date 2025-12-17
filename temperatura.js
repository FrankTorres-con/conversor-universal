const sistemas = {
    "°C":"Celsius",
    "°F":"Fahrenheit",
    "K":"Kelvin",
    "°R":"Rankine",
    "°Re":"Réaumur"
};

const factores = {
    "°C":1,
    "°F":1.8,
    "K":1,
    "°R":1.8,
    "°Re":1
};

let historial = [];

function llenarSelects(){
    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");
    for(let key in sistemas){
        origen.add(new Option(key,key));
        destino.add(new Option(key,key));
    }
}

function actualizarInfo(){
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;
    document.getElementById("infoOrigen").innerText = `${origen} – ${sistemas[origen]}`;
    document.getElementById("infoDestino").innerText = `${destino} – ${sistemas[destino]}`;
}

function convertir(){
    const valor = parseFloat(document.getElementById("valor").value);
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;
    if(isNaN(valor)){document.getElementById("resultado").innerText="⚠️ Valor inválido"; return;}

    let resultado;
    if (origen === "°F") {
        resultado = (valor - 32) / factores[origen];
    } else if (origen === "K") {
        resultado = valor - 273.15;
    } else if (origen === "°R") {
        resultado = (valor - 491.67) / factores[origen];
    } else if (origen === "°Re") {
        resultado = valor * 1.25;
    } else {
        resultado = valor;
    }

    // Convertir de origen a destino
    if (destino === "°F") {
        resultado = (resultado * factores[destino]) + 32;
    } else if (destino === "K") {
        resultado = resultado + 273.15;
    } else if (destino === "°R") {
        resultado = (resultado + 273.15) * 1.8;
    } else if (destino === "°Re") {
        resultado = resultado * 1.25;
    }

    const texto = `${valor} ${origen} (${sistemas[origen]}) → ${resultado} ${destino} (${sistemas[destino]})`;
    document.getElementById("resultado").innerText = texto;
    historial.unshift(texto);
    if(historial.length>15) historial.pop();
    actualizarHistorial();
}

function limpiar(){
    document.getElementById("valor").value="";
    document.getElementById("resultado").innerText="Resultado:";
}

function actualizarHistorial(){
    document.getElementById("historial").value = historial.join("\n");
}

function copiarResultado(){
    navigator.clipboard.writeText(document.getElementById("resultado").innerText);
    alert("Resultado copiado");
}

function exportarHistorial(){
    if(!historial.length){alert("Historial vacío"); return;}
    const blob = new Blob(["Historial de Temperatura\n----------------------\n"+historial.join("\n")],{type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download="historial_temperatura.txt";
    a.click();
}

document.addEventListener("DOMContentLoaded",()=>{
    llenarSelects();
    actualizarInfo();
    document.getElementById("convertirBtn").addEventListener("click",convertir);
    document.getElementById("limpiarBtn").addEventListener("click",limpiar);
    document.getElementById("copiarBtn").addEventListener("click",copiarResultado);
    document.getElementById("exportarBtn").addEventListener("click",exportarHistorial);
    document.getElementById("origen").addEventListener("change",actualizarInfo);
    document.getElementById("destino").addEventListener("change",actualizarInfo);
});
