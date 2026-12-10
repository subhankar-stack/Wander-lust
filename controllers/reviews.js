const Reviews = require("../models/reviews.js");
const Listing = require("../models/listing.js");

module.exports.createReview = async (req, res, next) => {
  let listing = await Listing.findById(req.params.id);
  let newReviews = new Reviews(req.body.review);
  newReviews.author = req.user._id;

  listing.reviews.push(newReviews);

  await newReviews.save();
  await listing.save();

  req.flash("success", "New Review added!");

  res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;

  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Reviews.findByIdAndDelete(reviewId);

  req.flash("success", "Review Deleted!");

  res.redirect(`/listings/${id}`);
};
