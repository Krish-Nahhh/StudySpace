const { one, id } = require('../db');

exports.findOne = ({ user }) => one('SELECT * FROM pomodoros WHERE "user"=$1', [user]);
exports.update = ({ user, totalSessions, totalStudyTime, tasksDone, todos, notes }) => one(
  `INSERT INTO pomodoros (_id,"user","totalSessions","totalStudyTime","tasksDone",todos,notes)
   VALUES ($1,$2,coalesce($3::float8,0),coalesce($4::float8,0),coalesce($5::float8,0),coalesce($6::jsonb,'[]'),coalesce($7,''))
   ON CONFLICT ("user") DO UPDATE SET
     "totalSessions"=coalesce($3,pomodoros."totalSessions"),
     "totalStudyTime"=coalesce($4,pomodoros."totalStudyTime"),
     "tasksDone"=coalesce($5,pomodoros."tasksDone"),
     todos=coalesce($6,pomodoros.todos), notes=coalesce($7,pomodoros.notes),
     "updatedAt"=now() RETURNING *`,
  [id(), user, totalSessions, totalStudyTime, tasksDone, JSON.stringify(todos), notes]
);
