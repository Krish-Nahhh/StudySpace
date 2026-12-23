// Run only with a disposable, empty PostgreSQL database.
const assert = require('node:assert/strict');
const db = require('./db');
const User = require('./models/User');
const Message = require('./models/Message');
const Session = require('./models/StudySession');
const Resource = require('./models/Resource');
const Timer = require('./models/Pomodoro');

async function test() {
  await db.initialize();
  await db.initialize();
  const app = require('express')();
  app.use(require('express').json());
  app.use('/settings', require('./routes/settingsRoutes'));
  const server = app.listen(0,'127.0.0.1');
  await require('events').once(server,'listening');
  try {
    const url = 'http://127.0.0.1:' + server.address().port + '/settings';
    assert.equal((await (await fetch(url)).json()).focusTime,25);
    const response = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"focusTime":30}'});
    assert.equal((await response.json()).settings.focusTime,30);
  } finally { server.close(); }
  const { _id: from } = await User.create({name:'Test',email:'test@example.org',passwordHash:'fixture'});
  assert.equal((await User.list())[0].passwordHash, undefined);
  const session = await Session.create({title:'Study',hostEmail:'test@example.org'});
  assert.equal((await Session.updateNotes(session._id,'notes')).notes,'notes');
  const room = 'session:' + session._id;
  const { _id } = await Message.create({type:'session',room,session:session._id,from,text:'Hello',attachments:[]});
  await Message.edit(_id,'Edited');
  await Message.toggle(_id,from,'ok');
  assert.equal((await Message.full(_id)).reactions.length,1);
  await Message.toggle(_id,from,'ok');
  const [msg] = await Message.history(room);
  assert.equal(msg.from._id,from);
  assert.equal(msg.text,'Edited');
  assert.deepEqual(msg.reactions,[]);
  await Timer.update({user:from,totalSessions:3,todos:[{text:'read'}]});
  assert.equal((await Timer.update({user:from,notes:'done'})).totalSessions,3);
  const resource = await Resource.create({title:'Book'});
  assert.ok(await Resource.findByIdAndDelete(resource._id));
  console.log('PostgreSQL smoke checks passed');
}
if (process.env.DISPOSABLE_DB !== 'yes') throw Error('Use a disposable DB and set DISPOSABLE_DB=yes');
test().catch(err => { console.error(err); process.exitCode=1; }).finally(() => db.pool.end());
