/*  COPIE E COLE ESTE ENUNCIADO NO VSCODE! (arquivo .js)
Prova prática de recuperação do nivelamento (AV1) + prova (AV2).
Pode consultar o seu GitHub ou o do professor: https://github.com/profpatrickoli
Cópia de outros colegas ou uso de outros sites na internet (Google, IA, etc) = zero na recuperação! */

/* 1) (0,5 p) Crie variáveis para armazenar seu nome, altura, série e turma. Após isso, mostre no terminal uma mensagem personalizada se apresentando. */
nome = "Antonio"
tamanho = 1.72
turma = "dsc"
serie = 3
    console.log("OI, meu nome é", nome, "Minha altura é", tamanho, "Minha turma é", turma, "e minha série é", serie,)
/* 2) (0,5 p) Crie uma lista com 3 esportes que você gosta */
const esportes = ["Futsal", "Futebol", "Kings-League"]
/* 3) (1,0 p) Crie uma condição que verifica se você é maior que o professor Patrick, que possui 1.73 de altura */
if (tamanho < 1.73) {
    console.log("Você não é maior que o professor")
} else {
    console.log("Você é maior que o professor")
}

const altura = false
if (tamanho >= 1.72 && altura == true){
    console.log("Tudo certo, você é maior que o professor")
}
/* 4) (1,0 p) Crie uma função que mostre os 3 esportes no terminal. Use o laço de repetição que preferir. */
 const esportes = ["Futsal", "Futebol", "Kings-League"]
let contador = 0 // variável de início
while(contador < esportes.length){ // condição de parada
    console.log(esportes[contador] )
    contador = contador + 1 // controle do laço
} /*
/* 5) (1,0 p) Crie um código que verifica se o esporte "natação" existe na lista criada da questão 2. */

/* 6) (1,0 p) Crie um laço de repetição que conta de 0 até -10 */
