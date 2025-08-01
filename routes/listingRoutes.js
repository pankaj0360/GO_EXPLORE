const express = require('express');
const Router = express.Router();
const {isLoggedIn,validateListing,isOwner}= require('../middleware.js');
const listingsController = require('../controllers/listings.js');
const multer = require('multer');
const { storage } = require('../cloudConfig.js');
const upload = multer({storage });

//listings route 

Router.get("/", listingsController.AllListing);

// create listing route

Router.get("/new",isLoggedIn, listingsController.newListing);
Router.post("/",isLoggedIn,upload.single('listing[image]'),validateListing,listingsController.createListing);

//show listing route

Router.get("/:id",listingsController.showListing);

// edit listing and update listing route

Router.get("/:id/edit",isOwner, isLoggedIn, listingsController.editListing);
Router.put("/:id",isOwner, isLoggedIn,upload.single('listing[image]'), validateListing, listingsController.updateListing); 

// delete listing route

Router.delete('/:id',isOwner, isLoggedIn, listingsController.destroyListing);

// search listings route
Router.post('/search', listingsController.searchListings);

// filter routes

Router.get("/filter/IconicCity",listingsController.IconicCity);
Router.get("/filter/Mountain",listingsController.Mountain);
Router.get("/filter/Camping",listingsController.Camping);
Router.get("/filter/Room",listingsController.Room)
Router.get("/filter/Farms",listingsController.Farms)
Router.get("/filter/castles",listingsController.castles)
Router.get("/filter/Arctic",listingsController.Arctic)
Router.get("/filter/Boat",listingsController.Boat)
Router.get("/filter/Amazing_pool",listingsController.Amazing_pool)
Router.get("/filter/Dome",listingsController.Dome)

module.exports = Router;