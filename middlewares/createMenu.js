var Topic = require("../models/topic").Topic

module.exports = async function(req, res, next) {
  try {
    res.locals.nav = []
    var menu = await Topic.find(null, {_id: 0, title: 1, nick: 1});
    console.log(menu);
    if (menu.length != 0) {
      res.locals.nav = menu;
    }
  } catch (err) {
    return next(err);
  }
  next();
}
