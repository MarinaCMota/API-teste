# Student Grade API

Uma API RESTful simples construída com Node.js e Express para gerenciamento de notas de estudantes. O sistema inclui validação de notas e uma lógica algorítmica para identificar o primeiro caractere único no nome do estudante.

## 🚀 Tecnologias

* [Node.js](https://nodejs.org/)
* [Express](https://expressjs.com/)

## 📋 Pré-requisitos

Para rodar este projeto, você precisa ter o **Node.js** instalado em sua máquina.

## 🔧 Instalação e Execução

1.  Clone o repositório ou baixe os arquivos.
2.  Abra o terminal na pasta do projeto.
3.  Instale as dependências:
    ```bash
    npm install
    ```
4.  Inicie o servidor:
    ```bash
    node server.js
    ```
5.  O servidor rodará em: `http://localhost:3000`

## 📡 Rotas da API

### 1. Listar Estudantes
Retorna todos os estudantes cadastrados.
* **Método:** `GET`
* **URL:** `/students`
* **Exemplo de Resposta:**
    ```json
    [
      {
        "id": 1,
        "name": "Gabriel",
        "grade": 8.5,
        "first_unique_char": "g"
      }
    ]
    ```

### 2. Buscar Estudante por ID
Retorna um estudante específico.
* **Método:** `GET`
* **URL:** `/students/:id`

### 3. Cadastrar Estudante
Cadastra um novo estudante. A nota deve ser entre 0 e 10.
* **Método:** `POST`
* **URL:** `/students`
* **Corpo (JSON):**
    ```json
    {
      "name": "Beatriz",
      "grade": 9.5
    }
    ```

## 🧠 Lógica do "Caractere Único"

A API processa o nome do estudante para encontrar a primeira letra que não se repete (case-insensitive).
* Exemplo: "Gabriel" -> Retorna 'g'.
* Exemplo: "Anna" -> Retorna '_' (todas as letras se repetem).
