const { one, all, id } = require('../db');

const withSender = `SELECT m.*, json_build_object('_id',u._id,'name',u.name,'email',u.email) AS "from"
  FROM messages m JOIN users u ON u._id=m."from"`;

exports.history = room => all(withSender + ' WHERE m.room=$1 ORDER BY m."createdAt",m._id', [room]);
exports.full = key => one(withSender + ' WHERE m._id=$1', [key]);
exports.findById = key => one('SELECT * FROM messages WHERE _id=$1', [key]);
exports.create = ({ type, room, from, toUser, session, text, attachments }) => one(
  `INSERT INTO messages (_id,type,room,"from","toUser",session,text,attachments)
   VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING _id`,
  [id(), type, room, from, toUser, session, text, JSON.stringify(attachments)]
);
exports.edit = (key, text) => one('UPDATE messages SET text=$2,edited=true WHERE _id=$1', [key, text]);
exports.toggle = (key, user, emoji) => one(
  `UPDATE messages SET reactions = CASE WHEN reactions @> jsonb_build_array($2::jsonb)
   THEN (SELECT coalesce(jsonb_agg(r),'[]') FROM jsonb_array_elements(reactions) r WHERE r <> $2::jsonb)
   ELSE reactions || jsonb_build_array($2::jsonb) END WHERE _id=$1`,
  [key, JSON.stringify({ user, emoji })]
);
