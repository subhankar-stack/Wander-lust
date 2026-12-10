const User = require("../models/user.js");
const Listing = require("../models/listing.js");
const { cloudinary } = require("../cloudConfig.js");

module.exports.renderProfile = async (req, res) => {
  const userListings = await Listing.find({ owner: req.user._id });
  res.render("users/profile.ejs", { user: req.user, userListings });
};

module.exports.updateProfilePicture = async (req, res) => {
  if (!req.file) {
    req.flash("error", "Please select an image file to upload.");
    return res.redirect("/profile");
  }

  const user = await User.findById(req.user._id);

  // Delete old avatar from Cloudinary if one exists
  if (user.avatar && user.avatar.filename) {
    await cloudinary.uploader.destroy(user.avatar.filename);
  }

  user.avatar = {
    url: req.file.path,
    filename: req.file.filename,
  };

  await user.save();
  req.flash("success", "Profile picture updated!");
  res.redirect("/profile");
};

module.exports.removeProfilePicture = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user.avatar && user.avatar.filename) {
    await cloudinary.uploader.destroy(user.avatar.filename);
  }

  user.avatar = {
    url: "",
    filename: "",
  };

  await user.save();
  req.flash("success", "Profile picture removed.");
  res.redirect("/profile");
};

module.exports.renderSignUpForm = (req, res) => {
  res.render("users/signup.ejs");
};

module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({
      email,
      username,
    });
    const registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }

      req.flash("success", "Wellcome to wanderlust");
      req.session.save(() => {
        res.redirect("/listings");
      })
      
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.login = async (req, res) => {
  req.flash("success", "Wellcome back to Wanderlust");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  delete req.session.redirectUrl;

  req.session.save(() => {
    res.redirect(redirectUrl);
  });
};

module.exports.logout = (req, res) => {
  req.logout((err) => {
    if (err) {
      req.flash("error", "Something went wrong while logging out!");
      return res.redirect("/listings");
    }
    req.flash("success", "Logged out successfully!");
    res.redirect("/listings");
  });
};
