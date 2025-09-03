const express = require('express');
const { prisma } = require('../db/prisma');
const userRouter = require('express').Router();

userRouter.get('/', (req, res) => {
  res.json({ message: 'Hello from the user router!' });
});

userRouter.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }   

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
          username,
          email,
          password: hashedPassword,
        },
    })

      res.status(201).json({ 
         "message": "User created successfully",
        user 
    
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
}); 

userRouter.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to login user' });
  }
}); 

module.exports = userRouter;