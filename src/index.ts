// AULA 1
let idade: number = 22;
//idade = "Beatriz"; // Erro: 'idade' deve ser do tipo 'number', mas o valor é do tipo 'string'.
//idade = []; // Erro: 'idade' deve ser do tipo 'number', mas o valor é do tipo 'object'.

function somar(a: number, b: number) {
    return a + b;
}

//somar("10", 20) // Erro: 'somar' espera dois argumentos do tipo 'number', mas recebeu 'string' e 'number'.

///////////////////////////////////////////////////////////////////////////////////////////////////
// AULA 2

interface IUser {
    name: string;
    email: string;
    phone: string;
}

let user: IUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890"
};

//user.country = "USA"; // Erro: Propriedade 'country' não existe em 'IUser'.
//user.name = 20; // Erro: 'name' deve ser do tipo 'string', mas o valor é do tipo 'number'.

//////////////////////////////////////////////////////////////
// AULA 3

let idade2: any = 22;
//idade2 = "Beatriz"; // Sem erro, pois 'idade2' é do tipo 'any'.
//idade2 = []; // Sem erro, pois 'idade2' é do tipo 'any'.

function somar2(a: number, b: number) {
    return a + b;
}

somar2(2, 10) // Sem erro, pois os argumentos são do tipo 'number'.

/////////////////////////////////////////////////////////////
// AULA 4

const nome: string = "Beatriz";
const idade3: any = 22; // Usando 'any' para permitir qualquer tipo de valor.

function somar3(a: number, b: number) {
    return a + b;
}

somar3(2, 10) // Sem erro, pois os argumentos são do tipo 'number'.

console.log(nome);

const beatriz = "";
console.log(beatriz);

////////////////////////////////////////////////////////
// AULA 5

interface IUsuario {
    nome: string;   
    email: string;
    telefone: string;
}

let usuario: IUsuario = {
    nome: "John Doe",
    email: "john.doe@example.com",
    telefone: "123-456-7890"
};

usuario.nome = "Jane Doe"; // Sem erro, pois 'nome' é do tipo 'string'.

function mostrarNomeDoUsuario(nome: string) {
    console.log(nome);
}

//////////////////////////////////////////////////////
// AULA 6

const nome2: string = "Beatriz";

type Usuario = {
    id: string;
    nome: string;
};

enum Status {
    Ativo,
    Cancelado,
}

function pegarNome(nome: string) {
    console.log(nome);
}