// Factores base: m²
const factores = {
    "mm²": 1e-6,
    "cm²": 1e-4,
    "m²": 1.0,
    "a": 100.0,
    "ha": 10000.0,
    "km²": 1_000_000.0,
    "ft²": 0.09290304,
    "yd²": 0.83612736,
    "Acre": 4046.8564224
};

// Descripciones
const descripciones = {
    "mm²": "Milímetro cuadrado",
    "cm²": "Centímetro cuadrado",
    "m²": "Metro cuadrado",
    "a": "Área",
    "ha": "Hectárea",
    "km²": "Kilómetro cuadrado",
    "ft²": "Pie cuadrado",
    "yd²": "Yarda cuadrada",
    "Acre": "Acre"
};

let historial = [];

function llenarSelects() {
    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");

    for (let unidad in factores) {
        origen.add(new Option(unidad, unidad));
        destino.add(new Option(unidad, unidad));
    }

    origen.value = "m²";
    destino.value = "ha";
}

function actualizarInfo() {
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;

    document.getElementById("infoOrigen").innerText = `${origen} – ${descripciones[origen]}`;
    document.getElementById("infoDestino").innerText = `${destino} – ${descripciones[destino]}`;
}

function convertir() {
    const valor = parseFloat(document.getElementById("valor").value);
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;

    if (isNaN(valor)) {
        document.getElementById("resultado").innerText = "⚠️ Ingresa un valor válido";
        return;
    }

    const enM2 = valor * factores[origen];
    const resultado = enM2 / factores[destino];

    const texto = `${valor} ${origen} → ${resultado.toFixed(6)} ${destino}`;
    document.getElementById("resultado").innerText = texto;

    historial.unshift(texto);
    if (historial.length > 20) historial.pop();
    actualizarHistorial();
}

function limpiar() {
    document.getElementById("valor").value = "";
    document.getElementById("resultado").innerText = "Resultado:";
}

function actualizarHistorial() {
    document.getElementById("historial").value = historial.join("\n");
}

function copiarResultado() {
    navigator.clipboard.writeText(document.getElementById("resultado").innerText);
    alert("Resultado copiado");
}

function copiarHistorial() {
    if (!historial.length) { alert("Historial vacío"); return; }
    navigator.clipboard.writeText(historial.join("\n"));
    alert("Historial copiado");
}

function exportarHistorial() {
    if (!historial.length) { alert("Historial vacío"); return; }
    const contenido = "Historial de Conversión de Área\n------------------------\n" + historial.join("\n");
    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "historial_area.txt";
    enlace.click();
}

document.addEventListener("DOMContentLoaded", () => {
    llenarSelects();
    actualizarInfo();
    document.getElementById("convertirBtn").addEventListener("click", convertir);
    document.getElementById("limpiarBtn").addEventListener("click", limpiar);
    document.getElementById("copiarBtn").addEventListener("click", copiarResultado);
    document.getElementById("copiarHistorialBtn").addEventListener("click", copiarHistorial);
    document.getElementById("exportarBtn").addEventListener("click", exportarHistorial);
    document.getElementById("origen").addEventListener("change", actualizarInfo);
    document.getElementById("destino").addEventListener("change", actualizarInfo);
});
