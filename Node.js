// This is a conceptual example of back-end code
const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
app.use(express.json());

// Set up the email transporter (using a dummy account for example)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your_email@gmail.com',
        pass: 'your_app_password'
    }
});

// A route to handle sign-up
app.post('/signup', async (req, res) => {
    const { email, password } = req.body;

    // In a real app, you would save the user to a database here.
    console.log(`New user signed up with email: ${email}`);

    // Create email content
    const mailOptions = {
        from: 'your_email@gmail.com',
        to: email,
        subject: 'Welcome to Aarogya Sahayak!',
        html: `<h2>Hello!</h2><p>Thank you for signing up for Aarogya Sahayak. We're excited to have you on board!</p>`
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Welcome email sent successfully!');
        res.status(200).send('User registered and welcome email sent.');
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).send('Error registering user and sending email.');
    }
});

// Start the server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});