var express = require('express');
var router = express.Router();
var Product = require('../models/product');

router.get('/', async function(req, res, next) {
    try {
        var products = await Product.find();
        res.render('products', { products: products });
    } catch (err) {
        next(err);
    }
});

router.post('/add', async function(req, res, next) {
    try {
        await Product.create(req.body);
        res.redirect('/products');
    } catch (err) {
        next(err);
    }
});

router.post('/edit/:id', async function(req, res, next) {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/products');
    } catch (err) {
        next(err);
    }
});

router.post('/delete/:id', async function(req, res, next) {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect('/products');
    } catch (err) {
        next(err);
    }
});

module.exports = router;