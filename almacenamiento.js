// Factores base: Byte
const factores = {
    bit: 0.125,
    Byte: 1.0,
    KB: 1e3,
    MB: 1e6,
    GB: 1e9,
    TB: 1e12,
    KiB: Math.pow(2, 10),
    MiB: Math.pow(2, 20),
    GiB: Math.pow(2, 30),
    TiB: Math.pow(2, 40)
};

// Descripciones de unidades
const descripciones = {
    bit: "Bit",
    Byte: "Byte",
    KB: "Kilobyte (1000 Bytes)",
    MB: "Megabyte (1 millón de Bytes)",
    GB: "Gigabyte (1 mil millones de Bytes)",
    TB: "Terabyte (1 billón de Bytes)",
    KiB: "Kibibyte (1024 Bytes)",
    MiB: "Mebibyte (1024² Bytes)",
    GiB: "Gibibyte (1024³ Bytes)",
    TiB: "Tebibyte (1024⁴ Bytes)"
};

let historial = [];

// Llenar selects
function llenarSelects() {
    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");

    for (let unidad in factores) {
        origen.add(new Option(unidad, unidad));
        destino.add(new Option(unidad, unidad));
    }

    origen.value = "Byte"; // valor por defecto
    destino.value = "KB";  // valor por defecto
}

// Actualizar descripciones
function actualizarInfo() {
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;

    document.getElementById("infoOrigenCodigo").innerText = `Origen: ${origen}`;
    document.getElementById("infoOrigenDescripcion").innerText = `Descripción: ${descripciones[origen]}`;

    document.getElementById("infoDestinoCodigo").innerText = `Destino: ${destino}`;
    document.getElementById("infoDestinoDescripcion").innerText = `Descripción: ${descripciones[destino]}`;
}

// Convertir almacenamiento
function convertir() {
    const valor = parseFloat(document.getElementById("valor").value);
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;

    if (isNaN(valor)) {
        document.getElementById("resultado").innerText = "⚠️ Ingresa un valor válido";
        return;
    }

    const bytes = valor * factores[origen]; // Convertir a bytes
    const resultado = bytes / factores[destino]; // Convertir a la unidad destino

    const texto = `${valor} ${origen} (${descripciones[origen]}) → ${resultado} ${destino} (${descripciones[destino]})`;
    document.getElementById("resultado").innerText = texto;

    historial.unshift(texto); // Agregar al historial
    if (historial.length > 15) historial.pop(); // Limitar a 15 elementos
    actualizarHistorial();
}

// Limpiar
function limpiar() {
    document.getElementById("valor").value = "";
    document.getElementById("resultado").innerText = "Resultado:";
}

// Actualizar historial
function actualizarHistorial() {
    document.getElementById("historial").value = historial.join("\n");
}

// Copiar resultado
function copiarResultado() {
    navigator.clipboard.writeText(document.getElementById("resultado").innerText);
    alert("Resultado copiado");
}

// Exportar historial
function exportarHistorial() {
    if (!historial.length) {
        alert("Historial vacío");
        return;
    }
    const contenido = "Historial de Conversión de Almacenamiento\n------------------------------\n" + historial.join("\n");
    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "historial_almacenamiento.txt";
    enlace.click();
}

// Inicializar
document.addEventListener("DOMContentLoaded", () => {
    llenarSelects();
    actualizarInfo();
    document.getElementById("convertirBtn").addEventListener("click", convertir);
    document.getElementById("limpiarBtn").addEventListener("click", limpiar);
    document.getElementById("copiarBtn").addEventListener("click", copiarResultado);
    document.getElementById("exportarBtn").addEventListener("click", exportarHistorial);
    document.getElementById("origen").addEventListener("change", actualizarInfo);
    document.getElementById("destino").addEventListener("change", actualizarInfo);
});
