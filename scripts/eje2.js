const formulario = document.getElementById('form');
const baseOrigen = document.getElementById('baseOrigen');
const numero = document.getElementById('numero');
const baseDestino = document.getElementById('baseDestino');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', function (event) {
  event.preventDefault(); // evita que la página se recargue al enviar el formulario

    const origen = parseInt(baseOrigen.value, 10);
    const destino = parseInt(baseDestino.value, 10);
    const texto = numero.value.trim();

  // Validamos que las bases estén entre 2 y 36 (límite de parseInt y toString)
    if (origen < 2 || origen > 36 || destino < 2 || destino > 36) {
        resultado.textContent = 'Las bases deben estar entre 2 y 36.';
        return;
    }

    if (texto === '') {
        resultado.textContent = 'Escribe un número a convertir.';
        return;
    }

  // 1) Convertimos el texto (en su base de origen) a decimal
    const decimal = parseInt(texto, origen);

  // Si parseInt no pudo convertir, el número no es válido para esa base
    if (isNaN(decimal)) {
        resultado.textContent = `"${texto}" no es válido en base ${origen}.`;
        return;
    }

  // 2) Convertimos el decimal a la base de destino
    const convertido = decimal.toString(destino).toUpperCase();

    resultado.textContent = `Resultado: ${convertido}`;
});