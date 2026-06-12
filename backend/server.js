import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors({
    origin: 'http://127.0.0.1:5500', 
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());

let internDatabase = [
    { id: 1, name: "Alex Mercer", role: "Frontend Intern" },
    { id: 2, name: "Zoe Lin", role: "Backend Intern" },
    { id: 3, name: "Marcus Vance", role: "DevOps Intern" }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));


app.get('/api/v1/interns', async (req, res) => {
    try {
        await delay(1000); 
        
       
        if (Math.random() < 0.1) {
            return res.status(500).json({ message: "Internal Server Error (Database Link Severed)" });
        }

        res.status(200).json(internDatabase);
    } catch (error) {
        res.status(500).json({ message: "Server Exception Encountered." });
    }
});

app.post('/api/v1/interns', async (req, res) => {
    try {
        await delay(800); 
        const { name, role } = req.body;

        // Validation Check (400 Bad Request)
        if (!name || !role) {
            return res.status(400).json({ message: "Bad Request: Name and Role parameters are required." });
        }

        
        const newIntern = {
            id: internDatabase.length + 1,
            name: String(name),
            role: String(role)
        };

        internDatabase.push(newIntern);
        res.status(201).json(newIntern);
    } catch (error) {
        res.status(500).json({ message: "Server Exception Encountered." });
    }
});


app.listen(PORT, () => {
    console.log(`[Cognitive Vault Active]: Server running securely on http://localhost:${PORT}`);
});