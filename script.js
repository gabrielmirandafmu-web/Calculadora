const visor = document.getElementById('visor');
const botoes = document.querySelectorAll('button');

botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const valor = botao.textContent;

        if (valor === 'C') {
            visor.value = '';
        } else if (valor === '=') {
            let conta = visor.value;
            conta = conta.replaceAll('x', '*');
            conta = conta.replaceAll('÷', '/');
            if (conta === '') {
                return;
            }

            try {
                visor.value = eval(conta);
            } catch (erro) {
                visor.value = 'Erro';
            }
        } else {
            if (visor.value === 'Erro') {
                visor.value = '';
            }
            visor.value += valor;
        }
    });
});

