const {aSqlp} = require('../../server.js');
const express = require('express');
const auth = express.Router();
const crypto = require('crypto');
const {SFTP} = require('../../components/fileHandler.js');

// Login
auth.post('/auth/login', async (req, res) => {
  try {
    const user = await aSqlp.query("select * from users where username = ?", req["body"]["username"]);
    if (user.length === 0) {
      res.json({result: "err", message: "No such user found in database."});
    } else {
      let hash = crypto.pbkdf2Sync(req.body.password, user[0][0].salt, 10000, 64, 'sha512').toString('hex');
      if (user[0][0].password !== hash) {
        res.send({result: "err", message: "Incorrect password provided."});
      } else {
        let sessionId = `E${crypto.randomBytes(5).toString('hex')}D${crypto.randomBytes(5).toString('hex')}G-CH00=`;
        req.session.user = {id: sessionId, username: req.body.username};

        res.send({result: "success", message: "Logged in successfully."});
      };
    };
  } catch (err) {
    res.json({result: "err", message: err.message});
  }
});

auth.post("/auth/logout", async (req, res) => {
  if (!req.session.user.username == req["body"]["username"]) {
    res.json({result: "err", message: "Incorrect user, you're not authorised to destroy user session."});
  }
  req.session.destroy((err) => {
    if (err) {
      res.json({result: "err", message: err.message});
    } else {
      res.json({result: "success", message: "Logged out successfully."});
    }
  });
});

//middleware
const middle = async (req, res, next) => {
  try {
    let user = await aSqlp.query("select * from users where username = ?", req.session.user.username);
    req.customData = user[0];
    next();
  } catch (err) {
    res.send(`Something happened: ${err.message}`);
  };
};

module.exports = {auth, middle};