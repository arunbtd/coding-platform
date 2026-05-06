const bcrypt = require("bcrypt");
const User = require("../../models/user");

const signupController = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email and password are required' });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists' });
        }
        
        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userCount = await User.countDocuments();

        // Create a new User. The first account is an admin so a fresh app can be managed.
        const user = new User({
            name,
            email,
            password: hashedPassword,
            role: userCount === 0 ? 'admin' : 'user'
        });

        await user.save();
        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).send({ message: 'Server error' });
    }
}

module.exports = signupController;
