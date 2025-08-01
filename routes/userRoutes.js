const express = require('express');
const Router = express.Router();
const passport = require('passport');
const {redirectTo }= require('../middleware.js');
const userController = require('../controllers/users.js');
const multer = require('multer');
const { storage } = require('../cloudConfig.js');
const upload = multer({storage });
Router.get('/signup',userController.signupForm);

Router.post('/signup',upload.single('profileImage'), userController.signup);

Router.get('/login',userController.loginForm);

Router.post('/login', redirectTo, passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }),userController.login);
Router.get('/logout', userController.logout);

module.exports = Router;