
require('dotenv').config()

const mongoose = require('mongoose')
const User = require('./models/User')

const checkRole = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)

        const user = await User.findOne({
            email: 'normaluser2@example.com'
        })

        if (user) {
            console.log('User Email:', user.email)
            console.log('User Role:', user.role)
        } else {
            console.log('User not found')
        }

    } catch (error) {
        console.log(error.message)
    } finally {
        await mongoose.connection.close()
    }
}

checkRole()
