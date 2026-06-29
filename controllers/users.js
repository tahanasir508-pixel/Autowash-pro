let client;

const HARDCODED_USER = {
    username: 'taha',
    password: 'taha123',
    id: 1,
    email: 'taha@autowash.local',
    role: 'admin'
};

const setClient = (dbClient) => {
    client = dbClient;
};

const createSession = (req, user) => {
    const token = 'auth-' + Date.now() + '-' + user.id;
    req.app.get('sessions').set(token, {
        id: user.id,
        username: user.username,
        role: user.role,
        loginTime: new Date()
    });
    return token;
};

const loginuser = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (username === HARDCODED_USER.username && password === HARDCODED_USER.password) {
            const token = createSession(req, HARDCODED_USER);
            return res.json({
                success: true,
                token,
                user: {
                    id: HARDCODED_USER.id,
                    username: HARDCODED_USER.username,
                    email: HARDCODED_USER.email,
                    role: HARDCODED_USER.role
                },
                message: 'Login successful'
            });
        }

        return res.status(401).json({ message: 'Invalid credentials' });
    } catch (error) {
        console.error('Error logging in:', error);
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};

module.exports = {
    loginuser,
    setClient,
    HARDCODED_USER
};
