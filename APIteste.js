const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Armazenamento em memória
let students = [];
let idCounter = 1;

/**
 * Função auxiliar: Encontra o primeiro caractere único (que não se repete)
 * Lógica:
 * 1. Converte para minúsculas para garantir a insensibilidade a caixa (Anna -> anna).
 * 2. Conta a frequência de cada caractere.
 * 3. Retorna o primeiro caractere que tiver a contagem igual a 1.
 */
const findFirstUniqueChar = (name) => {
    if (!name) return '_';
    
    const lowerName = name.toLowerCase();
    const charCount = {};

    // Conta as frequências de cada letra
    for (const char of lowerName) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    // Encontra a primeira letra com contagem 1
    for (const char of lowerName) {
        if (charCount[char] === 1) {
            return char;
        }
    }

    // Retorna '_' se todas as letras se repetirem
    return '_';
};

// Seed: Pré-populando com 3 registros 
const seedData = [
    { name: "Gabriel", grade: 8.5 },
    { name: "Anna", grade: 9.0 },
    { name: "Carlos", grade: 7.2 }
];

seedData.forEach(student => {
    students.push({
        id: idCounter++,
        name: student.name,
        grade: student.grade
    });
});

// --- ROTAS ---

// GET /students: Retorna uma lista com os estudantes cadastrados
app.get('/students', (req, res) => {
    const responseData = students.map(student => ({
        ...student,
        first_unique_char: findFirstUniqueChar(student.name)
    }));

    res.json(responseData);
});

// GET /students/:id: Retorna os dados de um estudante específico pelo id
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }

    res.json({
        ...student,
        first_unique_char: findFirstUniqueChar(student.name)
    });
});

// POST /students: Cadastra um estudante com nome e nota
app.post('/students', (req, res) => {
    const { name, grade } = req.body;

    // Validação
    if (!name || typeof grade !== 'number') {
        return res.status(400).json({ error: "Name and numeric grade are required." });
    }

    // Validação da regra de negócio: nota entre 0 e 10
    if (grade < 0 || grade > 10) {
        return res.status(400).json({ error: "Grade must be between 0 and 10." });
    }

    const newStudent = {
        id: idCounter++,
        name,
        grade
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});