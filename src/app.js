const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const methodOverride = require('method-override');
const session = require('express-session');
const localsCheck = require('./middlewares/localsCheck');

require('dotenv').config();

if (!process.env.SESSION_SECRET) throw new Error('SESSION_SECRET not set');

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

/* MIDDLERWARE */
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
app.use(methodOverride('_method'));
app.use(session({
  secret: process.env.SESSION_SECRET,
  name: 'sid',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1 * 60 * 60 * 1000,
    path: '/',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  },
}));
app.use(localsCheck);

/* ENRUTADORES */
const homeRouter = require('./routes/home');
const adminRouter = require('./routes/admin');
const usersRouter = require('./routes/users');
const productsRouter = require('./routes/products');
const apiRouter = require('./routes/api');

/* ----HOME---- */
app.use('/', homeRouter);
/* ----ADMIN---- */
app.use('/admin', adminRouter);
/* ----USERS---- */
app.use('/users', usersRouter);
/* ----PRODUCTS---- */
app.use('/products', productsRouter);
/* ----APIs---- */
app.use('/api', apiRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).render('not-found');
});

// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';
  res.status(status).render('error', { status, message });
});

module.exports = app;
