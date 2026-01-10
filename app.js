var createError = require('http-errors');
var express = require('express');
var path = require('path');
var logger = require('morgan');

var propertiesRouter = require('./v0/routes/propertyRoutes');
var reservationsRouter = require('./v0/routes/reservationRoutes');
var usersRouter = require('./v0/routes/userRoutes');
var authRouter = require('./v0/routes/authRoutes');
var reviewsRouter = require('./v0/routes/reviewRoutes');

const { verifyToken } = require('./middlewares/auth/authentication');


var app = express();

// view engine setup
//app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/static', express.static(path.join(__dirname, 'public')));

// config app router
app.use('/properties', propertiesRouter);
app.use('/reservations', verifyToken, reservationsRouter);
app.use('/users', usersRouter)
app.use('/auth', authRouter)
app.use('/reviews', reviewsRouter)
// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
