
require('dotenv').config()

const mongoose = require('mongoose')
const User = require('./models/User')

const makeAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)

        const user = await User.findOneAndUpdate(
            { email: 'testuser@example.com' },
            { role: 'admin' },
            { new: true }
        )

        if (!user) {
            console.log('User not found. Register the user first.')
        } else {
            console.log('Admin account created successfully!')
            console.log('Email:', user.email)
            console.log('Role:', user.role)
        }

    } catch (error) {
        console.log('Error:', error.message)
    } finally {
        await mongoose.connection.close()
    }
}

makeAdmin()
