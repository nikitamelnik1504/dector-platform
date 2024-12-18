import { defineEventHandler, readBody } from 'h3';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const usersFilePath = path.resolve('server/users.json');

const generateToken = () => {
  return crypto.randomBytes(64).toString('hex');
};

const getUserByToken = async (token) => {
  const data = await fs.readFile(usersFilePath, 'utf-8');
  const users = JSON.parse(data);
  return users.find((user) => user.accessToken === token);
};

export default defineEventHandler(async (event) => {
  const method = event.req.method;

  if (method === 'GET') {
    const token = event.req.headers['authorization']?.split(' ')[1];

    if (token) {
      const user = await getUserByToken(token);
      if (user) {
        return {
          success: true,
          user: {
            email: user.email,
            dectorId: user.dectorId,
            accessToken: user.accessToken
          }
        };
      }
      return { success: false, message: 'User not found' };
    }
    return { success: false, message: 'No token provided' };
  } else if (method === 'POST') {
    const { email, password } = await readBody(event);
    const users = JSON.parse(await fs.readFile(usersFilePath, 'utf-8'));

    const user = users.find((user) => user.email === email && user.password === password);

    if (user) {
      if (!user.accessToken) {
        const newToken = generateToken();
        user.accessToken = newToken;

        await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));

        return {
          success: true,
          accessToken: newToken
        };
      }

      return {
        success: true,
        accessToken: user.accessToken
      };
    }
    return { success: false, message: 'Invalid email or password' };
  } else {
    event.res.statusCode = 405;
    return { success: false, message: 'Method not allowed' };
  }
});
