const readline = require('readline')
const converter = require('./converter')
const mensagens = require('./mensagens')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar() {
    rl.question(mensagens.mensagemValor(), (valor) => {
        console.log(valor)
        if(valor.toLowerCase() === 'sair') {
            console.log('Encerrada.');
            rl.close();
            return;
        }

        const valorEmNumero = parseFloat(valor);

        rl.question(mensagens.mensagemMoeda(), (moeda) =>{
            let resultado;

            if(moeda.toUpperCase() === 'USD') {
                resultado = converter.converterUSD(valorEmNumero);
                console.log(`Resultado: $${resultado.toFixed(2)}`);
            } else if(moeda.toUpperCase() === 'EUR') {
                resultado = converter.converterEUR(valorEmNumero);
                console.log(`Resultado: EUR${resultado.toFixed(2)}`);
            }else {
                console.log('Moeda inválida.');
            }

                perguntar();
        })
    })
}

perguntar();