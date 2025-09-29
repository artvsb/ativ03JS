let pu, qtd, total, desc;
const prompt = require('prompt-sync')();

function calcularTotal() {
    total = pu * qtd;
    return total;
}

function aplicarDesconto() {
    if (total >= 100) {
        desc = 0.1 * total
        total = total * 0.9;
        return `Você possui um desconto de R$ ${desc}. Você pagará pela sua compra apenas ${total}.`
    } else {
        return 'Você não tem nenhum desconto hoje.'
    }
}

pu = Number(prompt('Insira o preço unitário do produto: '));
qtd = Number(prompt('Agora insira a quantidade comprada: '));
console.log(`Sua compra deu um valor de R$ ${calcularTotal()}. ${aplicarDesconto()}`);