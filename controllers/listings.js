const Listing = require('../models/listing.js');
const wrapAsync = require('../utils/wrapAsync.js');
const geocodeLocation = require('../utils/geocode');

module.exports.AllListing = wrapAsync(async (req,res,next)=>{
    const listings= await Listing.find({});
    res.render('listings/listings.ejs',{listings});
})

module.exports.newListing = (req,res,)=>{
     res.render('listings/new.ejs');
}

module.exports.createListing = wrapAsync(async (req,res,next)=>{
    console.log(req.body.listing)
    let url = req.file.path;
    let filename = req.file.filename;
    const geometry = await geocodeLocation(req.body.listing.location);
    const listing = new Listing(req.body.listing);
    listing.owner = req.user._id; 
    listing.image = {url, filename};
    listing.geometry = geometry;
    await listing.save();
    req.flash('success', ' New listing created!');
    res.redirect(`/listings/${listing._id}`);
})
module.exports.showListing =wrapAsync( async (req,res,next)=>{
    const {id} = req.params;
    const listing = await Listing.findById(id)
        .populate({ path: 'reviews', populate: { path: 'author' } })
        .populate('owner');

    if(!listing){
        req.flash('error', 'Listing not found!');
       return res.redirect('/listings');
    }
    res.render('listings/show.ejs',{listing});
})
module.exports.editListing = wrapAsync( async (req,res,next)=>{
    const id = req.params.id;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash('error', 'Listing does not exist!');
        res.redirect('/listings');
    }
    let orignalImage = listing.image.url;
    orignalImage = orignalImage.replace("/upload","/upload/w_250");
    res.render('listings/edit.ejs', {listing,orignalImage});
})
module.exports.updateListing = wrapAsync( async (req,res,next)=>{
    const {id} = req.params; 
    const geometry = await geocodeLocation(req.body.listing.location);
    let listing = await Listing.findByIdAndUpdate(id,req.body.listing, {new: true});
    
    if(req.file){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }
    listing.geometry = geometry;
    await listing.save();
    
    req.flash('success', 'Listing updated successfully!');
    res.redirect(`/listings/${id}`);
})
module.exports.searchListings = wrapAsync(async (req, res, next) => {
    const searchQuery = req.body.search; 
    if (!searchQuery) {
        req.flash('error', 'Search query cannot be empty!');
        return res.redirect('/listings');
    }
    const listings = await Listing.find({
        $or: [
            { title: new RegExp(searchQuery, 'i') }, 
            { description: new RegExp(searchQuery, 'i') },
            { location: new RegExp(searchQuery, 'i') },
            { country: new RegExp(searchQuery, 'i') },
           
        ]
    });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    res.render('listings/listings.ejs', { listings });
});
module.exports.destroyListing = wrapAsync( async(req,res,next)=>{
    const id = req.params.id;
    await Listing.findByIdAndDelete(id);
    req.flash('success', 'Listing deleted successfully!');
    res.redirect('/listings');
})


// tag function


module.exports.IconicCity= wrapAsync(async(req,res,next)=>{
    const listings =  await Listing.find({tag:'Iconic citie' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Mountain= wrapAsync(async(req,res,next)=>{
    const listings =  await Listing.find({tag:'Mountain' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Camping= wrapAsync(async(req,res,next)=>{
    const listings =  await Listing.find({tag:'Camping' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Farms= wrapAsync(async(req,res,next)=>{
    const listings =   await Listing.find({tag:'Farm' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Room= wrapAsync(async(req,res,next)=>{
    const listings =   await Listing.find({tag:'Room' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.castles= wrapAsync(async(req,res,next)=>{
    const listings =   await Listing.find({tag:'Castle' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Arctic= wrapAsync(async(req,res,next)=>{
    const listings =   await Listing.find({tag:'Arctic' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Boat= wrapAsync(async(req,res,next)=>{
    const listings =   await Listing.find({tag:'Boat' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Amazing_pool= wrapAsync(async(req,res,next)=>{
    const listings =   await Listing.find({tag:'Amazing pool' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})
module.exports.Dome= wrapAsync(async(req,res,next)=>{
    const listings =   await Listing.find({tag:'Dome' });
    if (listings.length === 0) {
        req.flash('error', 'No listings found for your search query!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing find successfully!');
    res.render('listings/listings.ejs', { listings });
})