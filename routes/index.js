var express = require('express');
var router = express.Router();
var User = require('../models/user').User;
var data = require('../data').data;

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  var order = ['async', 'arrays', 'closures'];
  var topics = data.slice().sort(function(x, y) {
    return order.indexOf(x.nick) - order.indexOf(y.nick);
  });
  res.render('index', { title: 'JavaScript', counter: req.session.counter, topics: topics, active: 'home' });
});

/* GET login/registration page. */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход', error: null, active: 'login' });
});

/* POST login/registration page. */
router.post('/logreg', async function(req, res, next) {
  try {
    var username = (req.body.username || '').trim();
    var password = req.body.password || '';

    if (!username || !password) {
      return res.render('logreg', {title: 'Вход', error: 'Введите имя и пароль', active: 'login'});
    }

    var user = await User.findOne({username: username});
    if (!user) {
      // такого пользователя нет — создаём
      user = new User({username: username, password: password});
      await user.save();
    } else if (!user.checkPassword(password)) {
      return res.render('logreg', {title: 'Вход', error: 'Пароль не верный', active: 'login'});
    }

    req.session.user_id = user._id;
    // дожидаемся сохранения сессии, и только потом делаем редирект
    req.session.save(function(err) {
      if (err) return next(err);
      res.redirect('/');
    });
  } catch (err) {
    next(err);
  }
});

/* POST logout. */
router.post('/logout', function(req, res, next) {
  req.session.destroy(function() {
    res.locals.user = null;
    res.redirect('/');
  });
});

module.exports = router;
