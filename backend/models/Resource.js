const { one, all, id } = require('../db');

exports.list = () => all('SELECT * FROM resources ORDER BY "createdAt" DESC');
exports.findByIdAndDelete = key => one('DELETE FROM resources WHERE _id=$1 RETURNING _id', [key]);
exports.create = ({ title, description, link, subject, uploadedBy }) => one(
  'INSERT INTO resources (_id,title,description,link,subject,"uploadedBy") VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
  [id(), title, description, link, subject, uploadedBy]
);
