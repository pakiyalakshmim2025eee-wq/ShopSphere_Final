
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const readline = require('readline');
const User = require('./models/User');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function resetPassword() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const user = await User.findOne({
            email: 'testuser@example.com',
            role: 'admin'
        });

        if (!user) {
            console.log('Admin account not found.');
            return;
        }

        rl.question('Enter your new admin password: ', async (password) => {
            try {
                if (!password || password.length < 12) {
                    console.log('Password must be at least 12 characters.');
                    return;
                }

                const hashedPassword = await bcrypt.hash(password, 10);

                await User.updateOne(
                    { _id: user._id },
                    { $set: { password: hashedPassword } }
                );

                console.log('Admin password reset successfully!');
            } catch (error) {
                console.log('Reset failed:', error.message);
            } finally {
                rl.close();
                await mongoose.connection.close();
            }
        });

    } catch (error) {
        console.log('Error:', error.message);
        rl.close();
        await mongoose.connection.close();
    }
}

resetPassword();
