"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
//# sourceMappingURL=index.js.map