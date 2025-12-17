// Sistemas de numeración y descripciones
const sistemas = {
    Decimal: "Sistema decimal (base 10)",
    Binario: "Sistema binario (base 2)",
    Octal: "Sistema octal (base 8)",
    Hexadecimal: "Sistema hexadecimal (base 16)"
};

let historial = [];

// Llenar selects
function llenarSelects() {
    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");
    for (let key in sistemas) {
        origen.add(new Option(key, key));
        destino.add(new Option(key, key));
    }
    origen.value = "Decimal";
    destino.value = "Binario";
}

// Actualizar info
function actualizarInfo() {
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;
    document.getElementById("infoOrigen").innerText = `${origen} – ${sistemas[origen]}`;
    document.getElementById("infoDestino").innerText = `${destino} – ${sistemas[destino]}`;
}

// Convertir
function convertir() {
    const valor = document.getElementById("valor").value.trim();
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;

    if (!valor) {
        document.getElementById("resultado").innerText = "⚠️ Ingresa un valor válido";
        return;
    }

    let decimal;
    try {
        switch (origen) {
            case "Decimal": decimal = parseInt(valor, 10); break;
            case "Binario": decimal = parseInt(valor, 2); break;
            case "Octal": decimal = parseInt(valor, 8); break;
            case "Hexadecimal": decimal = parseInt(valor, 16); break;
            default: throw "Error";
        }

        let convertido;
        switch (destino) {
            case "Decimal": convertido = decimal.toString(10); break;
            case "Binario": convertido = decimal.toString(2); break;
            case "Octal": convertido = decimal.toString(8); break;
            case "Hexadecimal": convertido = decimal.toString(16).toUpperCase(); break;
            default: throw "Error";
        }

        const texto = `${valor} ${origen} (${sistemas[origen]}) → ${convertido} ${destino} (${sistemas[destino]})`;
        document.getElementById("resultado").innerText = texto;

        // Historial
        historial.unshift(texto);
        if (historial.length > 15) historial.pop();
        actualizarHistorial();

    } catch (e) {
        document.getElementById("resultado").innerText = "⚠️ Valor inválido para el sistema seleccionado";
    }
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
    const contenido = "Historial de Conversión de Números\n------------------------------\n" + historial.join("\n");
    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "historial_numeros.txt";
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
