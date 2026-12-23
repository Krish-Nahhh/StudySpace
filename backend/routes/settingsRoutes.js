const router = require('express').Router();
const { one, id } = require('../db');

router.get('/', async (req, res) => {
  await one('INSERT INTO settings (_id) VALUES ($1) ON CONFLICT DO NOTHING', [id()]);
  res.json(await one('SELECT * FROM settings'));
});

router.post('/', async (req, res) => {
  const { focusTime = 25, shortBreak = 5, longBreak = 15, cyclesBeforeLong = 4 } = req.body;
  const settings = await one(
    `INSERT INTO settings VALUES ($1,$2,$3,$4,$5)
     ON CONFLICT ((true)) DO UPDATE SET "focusTime"=$2,"shortBreak"=$3,
     "longBreak"=$4,"cyclesBeforeLong"=$5 RETURNING *`,
    [id(), focusTime, shortBreak, longBreak, cyclesBeforeLong]
  );
  res.json({ message: 'Settings updated successfully', settings });
});

module.exports = router;
