const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const { verifyToken, generateToken } = require('./miniapi/utils');

const app = express();
const PORT = 3000;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(bodyParser.json());

// Wczytaj użytkowników z pliku JSON
let users = require('./miniapi/users.json');

// ==================== LOGOWANIE ====================
app.post('/auth/login', (req, res) => {
	const { identifier, password } = req.body;
	const user = users.find(
		(u) => u.login === identifier && u.password === password
	);

	if (!user) {
		return res.status(401).json({ message: 'Invalid credentials' });
	}

	const accessToken = generateToken(user);
	res.json({ accessToken, user });
});

// ==================== REJESTRACJA ====================
app.post('/auth/register', (req, res) => {
	const { identifier, password, firstName, lastName, role } = req.body;

	if (users.find((u) => u.login === identifier)) {
		return res.status(409).json({ message: 'User already exists' });
	}

	const newUser = {
		id: Date.now().toString(),
		login: identifier,
		password,
		name: firstName,
		surname: lastName,
		role,
	};

	users.push(newUser);

	// Zapisz użytkowników do pliku JSON
	fs.writeFile(
		path.join(__dirname, 'miniapi', 'users.json'),
		JSON.stringify(users, null, 2),
		(err) => {
			if (err) {
				console.error('Error saving user:', err);
				return res.status(500).json({ message: 'Internal server error' });
			}

			res.status(201).json({
				accessToken: 'mocked-access-token',
				user: {
					id: newUser.id,
					name: newUser.name,
					surname: newUser.surname,
					role: newUser.role,
				},
			});
		}
	);
});

// ==================== ME (AKTUALNY UŻYTKOWNIK) ====================
app.get('/auth/me', verifyToken, (req, res) => {
	const user = users.find((u) => u.id === req.user.id);
	res.json(user);
});

// ==================== URUCHOMIENIE SERWERA ====================
app.listen(PORT, () => {
	console.log(`API running on http://localhost:${PORT}`);
});
