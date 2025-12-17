const sistemas = {
    "cm/s":"Centímetro por segundo",
    "m/s":"Metro por segundo",
    "km/h":"Kilómetro por hora",
    "mph":"Millas por hora",
    "ft/s":"Pie por segundo",
    "nudos":"Nudos",
    "Mach":"Mach"
};

const factores = {
    "cm/s":0.01,
    "m/s":1,
    "km/h":1000/3600,
    "mph":1609.344/3600,
    "ft/s":0.3048,
    "nudos":1852/3600,
    "Mach":343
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

    const mps = valor * factores[origen];
    const resultado = mps / factores[destino];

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
    const blob = new Blob(["Historial de Velocidad\n----------------------\n"+historial.join("\n")],{type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download="historial_velocidad.txt";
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
