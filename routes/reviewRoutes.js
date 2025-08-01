const express = require('express');
const Router = express.Router({mergeParams: true});
const listingController = require('../controllers/reviews.js');
const { validateReview, isLoggedIn,isReviewAuthor } = require('../middleware.js');

// create review route

Router.post('/',isLoggedIn, validateReview, listingController.createReview);

// delete review route

Router.delete('/:reviewId',isLoggedIn,isReviewAuthor,listingController.destroyReview);
module.exports = Router;
