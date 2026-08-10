export const users = {
  validUser: {
    username: process.env.USERNAME!,
    password: process.env.PASSWORD!,
  },

  invalidPasswordUser: {
    username: process.env.USERNAME!,
    password: 'WrongPassword',
  },
};