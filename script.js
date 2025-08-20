document.addEventListener('DOMContentLoaded', () => {
    const numeroInput = document.getElementById('numeroInput');
    const agregarBtn = document.getElementById('agregarBtn');
    const contador1Span = document.getElementById('contador1');
    const contador2Span = document.getElementById('contador2');
    const listaTiradasUl = document.getElementById('listaTiradas');

    const ruleta = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];

    let tiradas = [];
    let contador1 = 0;
    let contador2 = 0;

    const vecinos = (numero) => {
        const idx = ruleta.indexOf(numero);
        if (idx === -1) {
            return [];
        }
        const n = ruleta.length;
        const derecha = [
            ruleta[(idx + 1) % n],
            ruleta[(idx + 2) % n],
            ruleta[(idx + 3) % n],
            ruleta[(idx + 4) % n]
        ];
        const izquierda = [
            ruleta[(idx - 1 + n) % n],
            ruleta[(idx - 2 + n) % n],
            ruleta[(idx - 3 + n) % n],
            ruleta[(idx - 4 + n) % n]
        ];
        return [numero, ...derecha, ...izquierda];
    };

    const agregarNumero = () => {
        const numeroStr = numeroInput.value.trim();
        if (numeroStr === '') {
            return;
        }

        const num = parseInt(numeroStr, 10);
        if (isNaN(num) || num < 0 || num > 36) {
            alert("Por favor, introduce un número válido entre 0 y 36.");
            numeroInput.value = '';
            return;
        }

        if (tiradas.length > 0) {
            const anterior = tiradas[tiradas.length - 1];
            const grupo1 = vecinos(anterior);
            if (grupo1.includes(num)) {
                contador1 = 0;
            } else {
                contador1++;
            }
            contador1Span.textContent = contador1;

            if (tiradas.length >= 2) {
                const anterior2 = tiradas[tiradas.length - 2];
                const grupo2 = vecinos(anterior2);
                if (grupo2.includes(num)) {
                    contador2 = 0;
                } else {
                    contador2++;
                }
            }
            contador2Span.textContent = contador2;
        }

        tiradas.push(num);
        actualizarLista();
        numeroInput.value = '';
        numeroInput.focus();
    };

    const actualizarLista = () => {
        listaTiradasUl.innerHTML = '';
        tiradas.forEach(t => {
            const li = document.createElement('li');
            li.textContent = t;
            listaTiradasUl.prepend(li); // Agrega el nuevo elemento al principio de la lista
        });
    };

    agregarBtn.addEventListener('click', agregarNumero);

    numeroInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            agregarNumero();
        }
    });
});
