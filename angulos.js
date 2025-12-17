const sistemas = {
    "°":"Grados sexagesimales",
    "rad":"Radianes",
    "gon":"Grados centesimales",
    "′":"Minutos de ángulo",
    "″":"Segundos de ángulo",
    "rev":"Revoluciones completas"
};

const factores = {
    "°":1,
    "rad":180/Math.PI,
    "gon":0.9,
    "′":1/60,
    "″":1/3600,
    "rev":360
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

    // Convertir todo a grados primero
    const grados = valor * factores[origen];
    // De grados a destino
    const resultado = grados / factores[destino];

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

function copiarHistorial(){
    if(!historial.length){alert("Historial vacío"); return;}
    navigator.clipboard.writeText(historial.join("\n"));
    alert("Historial copiado");
}

function exportarHistorial(){
    if(!historial.length){alert("Historial vacío"); return;}
    const blob = new Blob(["Historial de Ángulos\n----------------------\n"+historial.join("\n")],{type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download="historial_angulos.txt";
    a.click();
}

document.addEventListener("DOMContentLoaded",()=>{
    llenarSelects();
    actualizarInfo();
    document.getElementById("convertirBtn").addEventListener("click",convertir);
    document.getElementById("limpiarBtn").addEventListener("click",limpiar);
    document.getElementById("copiarBtn").addEventListener("click",copiarResultado);
    document.getElementById("copiarHistorialBtn").addEventListener("click",copiarHistorial);
    document.getElementById("exportarBtn").addEventListener("click",exportarHistorial);
    document.getElementById("origen").addEventListener("change",actualizarInfo);
    document.getElementById("destino").addEventListener("change",actualizarInfo);
});
