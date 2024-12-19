import { defineEventHandler, readBody } from 'h3';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const usersFilePath = path.resolve('server/users.json');

const generateToken = () => crypto.randomBytes(64).toString('hex');

const getUserByToken = async (token) => {
  try {
    const data = await fs.readFile(usersFilePath, 'utf-8');
    const users = JSON.parse(data);
    return users.find((user) => user.accessToken === token) || null;
  } catch (error) {
    console.error('Error reading users file:', error);
    throw new Error('Failed to fetch users');
  }
};

export default defineEventHandler(async (event) => {
  const { method } = event.req;

  switch (method) {
    case 'GET': {
      const token = event.req.headers['authorization']?.split(' ')[1];
      if (!token) return { success: false, message: 'No token provided' };

      const user = await getUserByToken(token);
      return user
        ? {
            success: true,
            user: {
              email: user.email,
              dectorId: user.dectorId,
              accessToken: user.accessToken,
            },
          }
        : { success: false, message: 'User not found' };
    }

    case 'POST': {
      const { email, password } = await readBody(event);
      if (!email || !password)
        return { success: false, message: 'Email and password are required' };

      try {
        const users = JSON.parse(await fs.readFile(usersFilePath, 'utf-8'));
        const user = users.find(
          (u) => u.email === email && u.password === password
        );

        if (!user) return { success: false, message: 'Invalid email or password' };

        if (!user.accessToken) {
          user.accessToken = generateToken();
          await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));
        }

        return {
          success: true,
          accessToken: user.accessToken,
        };
      } catch (error) {
        console.error('Error handling login:', error);
        return { success: false, message: 'Failed to process login' };
      }
    }

    default:
      event.res.statusCode = 405;
      return { success: false, message: 'Method not allowed' };
  }
});
