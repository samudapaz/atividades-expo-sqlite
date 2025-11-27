import * as SQLite from 'expo-sqlite';

// criado  bando de dados

async function openDatabase() {
  try {
    const db = await SQLite.openDatabaseAsync('databasePAM.db');
    console.log("Banco de dados aberto com sucesso/ criado");
    return db;
  } catch (error) {
    console.log("Erro ao abrir o banco de dados:", error);
  }
}

// criando a tabela usuario
async function createTableUsuario(db: SQLite.SQLiteDatabase) {
  try {
    await db.execAsync(`
               PRAGMA journal_mode = WAL;
               CREATE TABLE IF NOT EXISTS TB_USUARIO( ID_US INTEGER PRIMARY KEY AUTOINCREMENT, 
                   NOME_US VARCHAR(100), EMAIL_US VARCHAR(100));
                   `);
    console.log("Tabela USUARIO criada com sucesso");
  } catch (error) {
    console.log("Erro ao criar a tabela USUARIO:", error);
  }

}
// inserir usuario
async function insertUsuario(db: SQLite.SQLiteDatabase, nome: string, email: string) {
  try {
    await db.runAsync('INSERT INTO TB_USUARIO (NOME_US, EMAIL_US) VALUES (?, ?)', nome, email);
    console.log("Cadastro realizado com sucesso.");
  } catch (error) {
    console.log("Erro ao inserir usuario:", error);
  }

}

// exibir usuarios

async function getUsuarios(db: SQLite.SQLiteDatabase) {
  try {
    const allRows = await db.getAllAsync('SELECT * FROM TB_USUARIO');
    return allRows; // AGORA A FUNÇÃO RETORNA A LISTA
  } catch (error) {
    console.log("Erro ao exibir todos os usuário", error);
    return [];
  }
}


// delete usuario
async function deleteUsuario(db: SQLite.SQLiteDatabase, id: number) {
  try {
    await db.runAsync('DELETE FROM TB_USUARIO WHERE ID_US = ?', id);
    console.log("Usuário deletado com sucesso.");
  } catch (error) {
    console.log("Erro ao deletar usuário:", error);
  }
}

export { openDatabase, createTableUsuario, insertUsuario, getUsuarios, deleteUsuario }
