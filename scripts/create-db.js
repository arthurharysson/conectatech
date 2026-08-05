const Database = require('better-sqlite3');
const path = require('path');

const dbPath = 'C:\\Users\\arthu\\OneDrive\\Documentos\\Projetos\\conectatech\\prisma\\dev.db';
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS "Usuario" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL UNIQUE,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  
  CREATE TABLE IF NOT EXISTS "Progresso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "usuarioId" INTEGER NOT NULL,
    "moduloId" INTEGER NOT NULL,
    "concluido" BOOLEAN NOT NULL DEFAULT 0,
    FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id"),
    UNIQUE ("usuarioId", "moduloId")
  );
  
  CREATE TABLE IF NOT EXISTS "ResultadoQuiz" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "usuarioId" INTEGER NOT NULL,
    "moduloId" INTEGER NOT NULL,
    "acertos" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,
    FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id"),
    UNIQUE ("usuarioId", "moduloId")
  );
  
  CREATE TABLE IF NOT EXISTS "Certificado" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "usuarioId" INTEGER NOT NULL UNIQUE,
    "notaFinal" REAL NOT NULL,
    "emitidoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id")
  );
`);

console.log('Tabelas criadas com sucesso!');
db.close();
