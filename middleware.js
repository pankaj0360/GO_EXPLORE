const ExpressError = require('./utils/ExpressError.js');
const { listingSchema,reviewSchema} = require('./schema.js');
const Listing = require('./models/listing.js'); 
const Review = require('./models/review.js');
module.exports.isLoggedIn = (req, res, next) => {
    
    if (!req.isAuthenticated()) {
        // If not authenticated, redirect to the login page
        req.session.redirectUrl = req.originalUrl; // Store the original URL to redirect after login
        req.flash('error', 'You must be logged in to access that page.');
        return res.redirect('/login');
    }
    // If authenticated, proceed to the next middleware or route handler
    next();
}
module.exports.redirectTo = (req,res,next) => {
    if (req.session.redirectUrl) {
         res.locals.redirectUrl = req.session.redirectUrl; // Store the redirect URL in locals
    }
    next();
}
module.exports.validateListing = (req, res, next) => {
    let {error} = listingSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error.details[0].message);
    }
    else{
        next();
    }
} 

module.exports. validateReview = (req, res, next) => {
    let {error} = reviewSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error.details[0].message);
    }
    else{
        next();
    }
}
module.exports.isOwner = async (req, res, next) => {
    const {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currentUser._id)) {
        req.flash('error', 'You are not owner of this listing!');
        return res.redirect(`/listings/${listing._id}`);
    }
    next();
}

module.exports.isReviewAuthor = async (req, res, next) => {
    const {id, reviewId} = req.params;
    const review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currentUser._id)) {
        req.flash('error', 'You are not the author of this review!');
        return res.redirect(`/listings/${id}`);
    }
    next();
}