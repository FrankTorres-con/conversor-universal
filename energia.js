// Tasas y descripciones de energía
const unidades = {
    J: "Joule",
    kJ: "Kilojoule",
    cal: "Caloría",
    kcal: "Kilocaloría",
    Wh: "Watt-hora",
    kWh: "Kilowatt-hora",
    eV: "Electronvolt",
    BTU: "British Thermal Unit"
};

// Factores base: Joule
const factores = {
    J: 1,
    kJ: 1000,
    cal: 4.184,
    kcal: 4184,
    Wh: 3600,
    kWh: 3.6e6,
    eV: 1.60218e-19,
    BTU: 1055.06
};

let historial = [];

// Llenar selects
function llenarSelects() {
    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");
    for (let key in unidades) {
        origen.add(new Option(key, key));
        destino.add(new Option(key, key));
    }
    origen.value = "J";
    destino.value = "kJ";
}

// Actualizar info
function actualizarInfo() {
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;
    document.getElementById("infoOrigen").innerText = `${origen} – ${unidades[origen]}`;
    document.getElementById("infoDestino").innerText = `${destino} – ${unidades[destino]}`;
}

// Convertir
function convertir() {
    const valor = parseFloat(document.getElementById("valor").value);
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;

    if (isNaN(valor)) {
        document.getElementById("resultado").innerText = "⚠️ Ingresa un valor válido";
        return;
    }

    const enJ = valor * factores[origen];
    const resultado = enJ / factores[destino];

    const texto = `${valor} ${origen} (${unidades[origen]}) → ${resultado.toFixed(6)} ${destino} (${unidades[destino]})`;

    document.getElementById("resultado").innerText = texto;

    // Historial
    historial.unshift(texto);
    if (historial.length > 15) historial.pop();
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
    const texto = document.getElementById("resultado").innerText;
    navigator.clipboard.writeText(texto);
    alert("Resultado copiado");
}

// Exportar historial
function exportarHistorial() {
    if (!historial.length) { alert("Historial vacío"); return; }
    const contenido = "Historial de Conversión de Energía\n--------------------------------\n" + historial.join("\n");
    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "historial_energia.txt";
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
