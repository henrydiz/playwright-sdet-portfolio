function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing env var ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value;
}

export const users = {
  validUser: {
    username: requireEnv('TEST_USERNAME'),
    password: requireEnv('TEST_PASSWORD'),
  },
  invalidPasswordUser: {
    username: requireEnv('TEST_USERNAME'),
    password: 'WrongPassword',
  },
  invalidUsernameUser: {
    username: 'wrongUser',
    password: requireEnv('TEST_PASSWORD'),
  },
};
