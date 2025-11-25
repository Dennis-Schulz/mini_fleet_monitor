import pool from '../db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function login(req, res) {
    const { email, password } = req.body;

    const user = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
    );

    if (user.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const validPassword = await bcrypt.compare(password, user.rows[0].password_hash);

    if (!validPassword) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
        { id: user.rows[0].id },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    return res.json({ token });
}

export async function register(req, res) {
    const { email, password } = req.body;    
    const password_hash = await bcrypt.hash(password, 10);

    try {
        await pool.query(
            'INSERT INTO users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING',
            [email, password_hash]
        );
        res.status(201).json({ message: 'User created successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}
