const cloudinery = require('cloudinary').v2;
const {CloudinaryStorage} = require('multer-storage-cloudinary');
cloudinery.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API,
    api_secret: process.env.CLOUD_SECRET_KEY
});
const storage = new CloudinaryStorage({    
    cloudinary: cloudinery,
    params: {
        folder: 'wanderlust',
        allowed_formats: ['jpeg', 'png', 'jpg','webp'],
    }
});
module.exports = {
    cloudinery,
    storage
};
