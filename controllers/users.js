const User = require('../models/user');
const wrapAsync = require('../utils/wrapAsync');

module.exports.signupForm = (req, res) => {
    res.render('users/signup');
}
module.exports.signup = wrapAsync(async (req, res, next) => {
    try {
        let url = req.file.path;
        let filename = req.file.filename;
        const image = {
            url: url,
            filename: filename
        }
        let { username, email, password } = req.body;
        const user = new User({ username, email,image});
        const registeredUser = await User.register(user, password);
        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash('success', 'Welcome to Wanderlust!');
            res.redirect('/listings');
        });
    } catch (e) {
        req.flash('error', e.message);
        res.redirect('/signup');
    }
})

module.exports.loginForm =  (req, res) => {
    res.render('users/login');
}
module.exports.login = async (req, res) => {
    req.flash('success', "You're in! Welcome to Go Explore.");
    let redirectUrl = res.locals.redirectUrl || '/listings';
    res.redirect(redirectUrl);
}
module.exports.logout = (req, res) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash('success', 'Thank you for visiting! Keep exploring with Go Explore.');
        res.redirect('/listings');
    });
}