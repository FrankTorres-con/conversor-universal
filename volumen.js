const sistemas = {
    "mL":"Mililitro",
    "cm³":"Centímetro cúbico",
    "dL":"Decilitro",
    "L":"Litro",
    "dam³":"Decámetro cúbico",
    "m³":"Metro cúbico",
    "Gal (US)":"Galón (US)",
    "Gal (UK)":"Galón (UK)",
    "Pinta (US)":"Pinta (US)",
    "oz":"Onza líquida",
    "Barril (US)":"Barril (US)"
};

const factores = {
    "mL":0.001,"cm³":0.001,"dL":0.1,"L":1.0,"dam³":1000.0,"m³":1000.0,
    "Gal (US)":3.78541,"Gal (UK)":4.54609,"Pinta (US)":0.473176,"oz":0.0295735,"Barril (US)":158.987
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

    const litros = valor * factores[origen];
    const resultado = litros / factores[destino];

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
    const blob = new Blob(["Historial de Volumen\n----------------------\n"+historial.join("\n")],{type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download="historial_volumen.txt";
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
