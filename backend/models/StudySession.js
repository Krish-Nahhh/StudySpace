const { one, all, id } = require('../db');

exports.list = () => all('SELECT * FROM studysessions ORDER BY "createdAt" DESC');
exports.findById = key => one('SELECT * FROM studysessions WHERE _id=$1', [key]);
exports.updateNotes = (key, notes) => one(
  'UPDATE studysessions SET notes=$2,"updatedAt"=now() WHERE _id=$1 RETURNING notes', [key, notes]
);
exports.create = ({ title, description, link, hostEmail }) => one(
  'INSERT INTO studysessions (_id,title,description,link,"hostEmail") VALUES ($1,$2,$3,$4,$5) RETURNING *',
  [id(), title, description, link, hostEmail]
);
