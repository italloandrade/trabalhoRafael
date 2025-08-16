const USD = 5.10
const EUR = 5.50

function converterUSD(valorEmReais) {
        return valorEmReais / USD;
}

function converterEUR(valorEmReais) {
    return valorEmReais / EUR;
}

module.exports = {converterUSD, converterEUR};