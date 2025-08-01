if(process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}
const express = require('express');
const app = express();
const methodOverride = require('method-override');
const path = require('path');
const mongoose = require('mongoose');
const MONGO_URL = process.env.MONGO_URL;
const engine = require('ejs-mate');
const ExpressError = require('./utils/ExpressError');
const listingRoutes = require('./routes/listingRoutes.js');
const reviewRoutes = require('./routes/reviewRoutes.js');
const userRoutes = require('./routes/userRoutes.js');
const session = require('express-session');
const flash = require('connect-flash');
const passport = require('passport');  
const User = require('./models/user.js');
const LocalStrategy = require('passport-local');
const companyRoutes = require("./routes/company");

const sessionOption = {
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expire: Date.now() + 3 * 24 * 60 * 60 * 1000, // 3 day
    maxAge: 3 * 24 * 60 * 60 * 1000 , // 1 day
    httpOnly: true,
    
  }
}

// connnection to mongodb

main().then(()=>{
    console.log("connection  succcessful")
}).catch((err)=>{
    console.log("connection failed", err);
})
async function main(){
    await mongoose.connect(MONGO_URL);
}

//view engine
app.engine('ejs', engine);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currentUser = req.user; // Make currentUser available in all views
    next();
});

app.use(companyRoutes);
app.use("/listings",listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);
app.use('/', userRoutes);
const port = process.env.PORT;

// Catch-all for unmatched routes (404)
app.all('*', (req, res, next) => {
    next(new ExpressError(404, 'Page Not Found'));
});

// Central error-handling middleware
app.use((err, req, res, next) => {
    let { statusCode = 500, message = 'Something went wrong!' } = err;
    res.render('error.ejs',{message});
});
//server started

app.listen(port,()=>{
    console.log(`Server is running in port ${port}`);
})

