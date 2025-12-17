// Tasas base: USD
const tasas = {
    USD: 1.0, PEN: 3.70, MXN: 17.0, ARS: 900.0, BRL: 5.0, COP: 4000.0, CLP: 950.0,
    EUR: 0.92, GBP: 0.78, CHF: 0.88,
    JPY: 150.0, CNY: 7.2, KRW: 1300.0, INR: 83.0,
    ZAR: 18.5, MAD: 10.0, EGP: 48.0,
    AUD: 1.50, NZD: 1.62
};

// Descripciones de monedas
const descripciones = {
    USD: "Dólar estadounidense",
    PEN: "Sol peruano",
    MXN: "Peso mexicano",
    ARS: "Peso argentino",
    BRL: "Real brasileño",
    COP: "Peso colombiano",
    CLP: "Peso chileno",
    EUR: "Euro",
    GBP: "Libra esterlina",
    CHF: "Franco suizo",
    JPY: "Yen japonés",
    CNY: "Yuan chino",
    KRW: "Won surcoreano",
    INR: "Rupia india",
    ZAR: "Rand sudafricano",
    MAD: "Dirham marroquí",
    EGP: "Libra egipcia",
    AUD: "Dólar australiano",
    NZD: "Dólar neozelandés"
};

let historial = [];

// Llenar selects
function llenarSelects() {
    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");

    for (let moneda in tasas) {
        origen.add(new Option(moneda, moneda));
        destino.add(new Option(moneda, moneda));
    }

    origen.value = "USD";
    destino.value = "PEN";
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

// Convertir dinero
function convertir() {
    const valor = parseFloat(document.getElementById("valor").value);
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;

    if (isNaN(valor)) {
        document.getElementById("resultado").innerText = "⚠️ Ingresa un monto válido";
        return;
    }

    const enUSD = valor / tasas[origen];
    const resultado = enUSD * tasas[destino];

    const texto = `${valor.toFixed(2)} ${origen} (${descripciones[origen]}) → ${resultado.toFixed(2)} ${destino} (${descripciones[destino]})`;
    document.getElementById("resultado").innerText = texto;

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
    navigator.clipboard.writeText(document.getElementById("resultado").innerText);
    alert("Resultado copiado");
}

// Exportar historial
function exportarHistorial() {
    if (!historial.length) { alert("Historial vacío"); return; }
    const contenido = "Historial de Conversión de Dinero\n------------------------------\n" + historial.join("\n");
    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "historial_dinero.txt";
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
