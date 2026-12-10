const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

//Connects backend to cloudinary account using the credentials stored in .env file
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

//sets up the storage engine for multer to use cloudinary for storing images
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "wanderlust", //folder name in cloudinary where images will be stored
    allowedFormats: ["jpeg", "png", "jpg"], //allowed image formats
  },
});

module.exports = {
  cloudinary,
  storage,
};
