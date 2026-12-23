const { one, all, id } = require('../db');

exports.findOne = ({ email }) => one('SELECT * FROM users WHERE email=$1', [email]);
exports.list = () => all('SELECT _id,name,email FROM users');
exports.create = ({ name, email, passwordHash }) => one(
  'INSERT INTO users VALUES ($1,$2,$3,$4) RETURNING _id,name,email',
  [id(), name, email, passwordHash]
);
