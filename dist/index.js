"use strict";
// AULA 1
let idade = 22;
//idade = "Beatriz"; // Erro: 'idade' deve ser do tipo 'number', mas o valor é do tipo 'string'.
//idade = []; // Erro: 'idade' deve ser do tipo 'number', mas o valor é do tipo 'object'.
function somar(a, b) {
    return a + b;
}
let user = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890"
};
//user.country = "USA"; // Erro: Propriedade 'country' não existe em 'IUser'.
//user.name = 20; // Erro: 'name' deve ser do tipo 'string', mas o valor é do tipo 'number'.
//////////////////////////////////////////////////////////////
// AULA 3
let idade2 = 22;
//idade2 = "Beatriz"; // Sem erro, pois 'idade2' é do tipo 'any'.
//idade2 = []; // Sem erro, pois 'idade2' é do tipo 'any'.
function somar2(a, b) {
    return a + b;
}
somar2(2, 10); // Sem erro, pois os argumentos são do tipo 'number'.
/////////////////////////////////////////////////////////////
// AULA 4
const nome = "Beatriz";
const idade3 = 22; // Usando 'any' para permitir qualquer tipo de valor.
function somar3(a, b) {
    return a + b;
}
somar3(2, 10); // Sem erro, pois os argumentos são do tipo 'number'.
console.log(nome);
const beatriz = "";
console.log(beatriz);
let usuario = {
    nome: "John Doe",
    email: "john.doe@example.com",
    telefone: "123-456-7890"
};
usuario.nome = "Jane Doe"; // Sem erro, pois 'nome' é do tipo 'string'.
function mostrarNomeDoUsuario(nome) {
    console.log(nome);
}
