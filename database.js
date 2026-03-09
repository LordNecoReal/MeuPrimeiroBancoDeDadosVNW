//Passo 1: Chamar o motor (sqlite3)
//É o pacote que realmente sabe como manituplar arquivos no disco rigido
const sqlite3 = require('sqlite3')

//passo 2: chamar o tradutor
// {open} : É a função responsavel pore estabelecer a conexão
// Ele localiza o arquivo database e diz: "node, pode começar a trabalhar aqui dentro"
const {open} = require('sqlite')

//Passo 3: Criar a função para criar o banco de dados
const criarBanco = async() => {

    //diz o nome do arquivo. Se o node não encontrar o database.db, ele cria o arquivo na hora

const db = await open ({
    filename: "./database.db",
    driver: sqlite3.Database
})

await db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT

   
)    
    `)
 console.log("banco de dados e tabela prontos!")

}

criarBanco()