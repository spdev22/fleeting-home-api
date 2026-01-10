const DB = require('./db.alquileres.json');
const { save } = require('./utils');

const create = async (review) => {
    DB.reviews.push(review);
    save(DB);
    return review;
}

module.exports = { create };