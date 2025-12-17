const sistemas = {
    "ns":"Nanosegundo",
    "µs":"Microsegundo",
    "ms":"Milisegundo",
    "s":"Segundo",
    "min":"Minuto",
    "h":"Hora",
    "d":"Día",
    "Semana":"Semana",
    "Mes":"Mes",
    "Año":"Año"
};

const factores = {
    "ns":1e-9,
    "µs":1e-6,
    "ms":1e-3,
    "s":1,
    "min":60,
    "h":3600,
    "d":86400,
    "Semana":604800,
    "Mes":2629746,
    "Año":31557600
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

    const segundos = valor * factores[origen];
    const resultado = segundos / factores[destino];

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
    const blob = new Blob(["Historial de Tiempo\n----------------------\n"+historial.join("\n")],{type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download="historial_tiempo.txt";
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
