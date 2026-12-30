const {bc, adminSql} = require('./server.js');
const {auth} = require('./routes/auth/auth.js');

const bodyParser = require('body-parser');
const file = require('express-fileupload');
const compress = require('compression');
const session = require('express-session');
const Storage = require('express-myql-session')(session);
const bcStorage = new Storage(
  {
    expiration: 3600000,
    createDatabaseTable: true
  },
  adminSql
);

bc.use(compress());
bc.use(session({
  name: 'BizCentrlCookie',
  secret: process.env.BCSECRET,
  resave: false,
  saveUninitialised: false,
  cookie: {maxAge: 3600000}
}));
bc.use(bodyParser.json());
bc.use(bodyParser.urlencoded({extended: true}));
bc.use(file());

// Auth
bc.use(auth);


bc.listen(3000, () => {
  console.log({status: "success", message: "Business Centrl live, listening...", version: "1.0.0"})
})