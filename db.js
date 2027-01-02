const {aSqlp} = require('./server.js');
const {sendTo} = require('./components/mailer.js');
const mail = require('nodemailer');

const tables = [
  "create table if not exists session(id varchar(255) primary key, user text, ip text, time text, country text, city text, timezone text, region text)",
  "create table if not exists users(userId varchar(255) primary key, email text, name text, username text, role text, password text, avatar text, salt text)"
]

const initTables = async () => {
  for (const q of tables) {
    await aSqlp.query(q);
  }

  const admin = await aSqlp.query("select * from users where role = ?", "admin");
  if (admin.length == 0) {
    const password = crypto.randomBytes(5).toString('hex');
    const a = crypto.randomBytes(2).toString('hex');
    const b = crypto.randomBytes(3).toString('hex');
    const c = crypto.randomBytes(4).toString('hex');
    let userId = "Uid"+c+"E"+b+"D"+a+"G";
    let salt = `01EDG44en${process.env.ADMIN_USERNAME}5workstation01${crypto.randomBytes(16).toString('hex')}-hu8bedgm`;
    let hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    let user_body = {
      userId: userId,
      email: process.env.ADMIN_EMAIL,
      name: process.env.ADMIN_NAME,
      username: process.env.ADMIN_USERNAME,
      role: "admin",
      password: hash,
      avatar: `/assets/pictures/placeholder.jpg`,
      salt: salt
    };

    try {
      await sqlp.query("insert into users set ?", user_body);
      await sendTo(process.env.USER, process.env.ADMIN_EMAIL, `Welcome aboard - Admin Details`, ``);

      console.log({result: "success", message: "Admin created successfully"});

    } catch (err) {
      console.log({result: "err", message: err.message});
    };
  }
}

module.exports = {initTables}