const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

const mensagens = require('./mensagens');
const converter = require('./converter');

function perguntar() {
    rl.question(mensagens.mensagemValor(), (valor) => {
        rl.question(mensagens.mensagemMoeda(), (moeda) => {
            let valorEmNumero = parseFloat(valor);
            let resultado;

            if (moeda.toUpperCase() === 'USD') {
                resultado = converter.converterUSD(valorEmNumero);
                console.log(`Resultado: USD$${resultado.toFixed(2)}`);
            } else if (moeda.toUpperCase() === 'EUR') {
                resultado = converter.converterEUR(valorEmNumero);
                console.log(`Resultado: EUR€${resultado.toFixed(2)}`);
            } else {
                console.log('Moeda inválida.');
            }

            perguntarNovamente();
        });
    });
}

function perguntarNovamente() {
    rl.question('Deseja continuar? (s/n): ', (resposta) => {
        if (resposta.toLowerCase() === 's') {
            perguntar();
        } else {
            console.log('Programa encerrado.');
            rl.close();
        }
    });
}

perguntar();
