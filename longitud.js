    // Factores de conversión (base: metro)
    const factores = {
        mm: 0.001,
        cm: 0.01,
        dm: 0.1,
        m: 1,
        dam: 10,
        hm: 100,
        km: 1000,
        in: 0.0254,
        ft: 0.3048,
        yd: 0.9144,
        mi: 1609.344,
        nmi: 1852
    };

    // Descripciones de unidades
    const descripciones = {
        mm: "Milímetro",
        cm: "Centímetro",
        dm: "Decímetro",
        m: "Metro",
        dam: "Decámetro",
        hm: "Hectómetro",
        km: "Kilómetro",
        in: "Pulgada",
        ft: "Pie",
        yd: "Yarda",
        mi: "Milla",
        nmi: "Milla náutica"
    };

    let historial = [];

    // Actualiza info de origen y destino
    function actualizarInfo() {
        const origen = document.getElementById("origen").value;
        const destino = document.getElementById("destino").value;
        document.getElementById("infoOrigen").innerText = "Origen: " + descripciones[origen];
        document.getElementById("infoDestino").innerText = "Destino: " + descripciones[destino];
    }

    // Convertir longitud
    function convertir() {
        const valor = parseFloat(document.getElementById("valor").value);
        const origen = document.getElementById("origen").value;
        const destino = document.getElementById("destino").value;

        if (isNaN(valor)) {
            document.getElementById("resultado").innerText = "⚠️ Ingresa un valor válido";
            return;
        }

        const enMetros = valor * factores[origen];
        const resultado = enMetros / factores[destino];

        const texto = `${valor} ${origen} (${descripciones[origen]}) → ${resultado.toFixed(4)} ${destino} (${descripciones[destino]})`;

        document.getElementById("resultado").innerText = "Resultado: " + texto;

        // Actualizar historial
        historial.unshift(texto);
        if (historial.length > 15) historial.pop();
        actualizarHistorial();
    }

    // Limpia inputs y resultado
    function limpiar() {
        document.getElementById("valor").value = "";
        document.getElementById("resultado").innerText = "Resultado:";
    }

    // Actualiza historial
    function actualizarHistorial() {
        const area = document.getElementById("historial");
        area.value = historial.join("\n");
    }

    // Copiar resultado al portapapeles
    function copiarResultado() {
        const texto = document.getElementById("resultado").innerText;
        navigator.clipboard.writeText(texto);
        alert("Resultado copiado");
    }

    // Exportar historial a TXT
    function exportarHistorial() {
        if (historial.length === 0) { alert("Historial vacío"); return; }

        const contenido = "Historial de Conversión de Longitud\n--------------------------------\n" + historial.join("\n");
        const blob = new Blob([contenido], { type: "text/plain" });
        const enlace = document.createElement("a");
        enlace.href = URL.createObjectURL(blob);
        enlace.download = "historial_longitud.txt";
        enlace.click();
    }

    // Ejecutar al cargar
    document.addEventListener("DOMContentLoaded", () => {
        actualizarInfo();

        document.getElementById("convertirBtn").addEventListener("click", convertir);
        document.getElementById("limpiarBtn").addEventListener("click", limpiar);
        document.getElementById("copiarBtn").addEventListener("click", copiarResultado);
        document.getElementById("exportarBtn").addEventListener("click", exportarHistorial);
    });
