var express = require('express');
var router = express.Router();
var Topic = require('../models/topic').Topic;
var checkAuth = require("../middlewares/checkAuth.js");
var data = require('../data').data;

var order = ['async', 'arrays', 'closures'];

/* Страница темы */
router.get("/:nick", checkAuth, async function(req, res, next) {
    var topics = await Topic.find({nick: req.params.nick});
    if(!topics.length) return next(new Error("Такой темы нет на сайте JavaScript"))
    var topic = topics[0];

    // расширенное содержимое страницы берём из data.js
    var extra = data.find(function(d) { return d.nick === topic.nick }) || {};
    var nextNick = order[(order.indexOf(topic.nick) + 1) % order.length];
    var next_topic = data.find(function(d) { return d.nick === nextNick });

    res.render('topic', {
        title: topic.title,
        picture: extra.avatar || topic.avatar,
        desc: extra.desc || topic.desc,
        text: extra.text || [],
        points: extra.points || [],
        code: extra.code || topic.code,
        nextTopic: next_topic,
        active: topic.nick
    })
});

module.exports = router;
