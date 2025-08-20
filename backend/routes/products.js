const express = require('express');
const router = express.Router();

const products = [
    {id: '1', title: 'AIR-MAX-90', description: 'Lightweight shoe', price: '1299'}
];

router.get('/', (req, res) => {
    res.json(products);
});

module.exports = router;