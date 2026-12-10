const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
  const searchQuery = (req.query.q || "").trim();
  let filter = {};

  if (searchQuery) {
    const regex = new RegExp(
      searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i"
    );
    filter = {
      $or: [
        { title: regex },
        { location: regex },
        { country: regex },
        { category: regex },
        { description: regex },
      ],
    };
  }

  const allListings = await Listing.find(filter);
  res.render("listings/index.ejs", { allListings, searchQuery });
};

module.exports.showListings = async (req, res) => {
  let { id } = req.params;
  let listings = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listings) {
    req.flash("error", "The listing you requested does not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listings });
};

module.exports.createListing = async (req, res, next) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();

  // Normalize single category string into an array
  if (
    req.body.listing &&
    req.body.listing.category &&
    !Array.isArray(req.body.listing.category)
  ) {
    req.body.listing.category = [req.body.listing.category];
  }

  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };

  if (response.body.features.length > 0) {
    newListing.geometry = response.body.features[0].geometry;
  }

  const savedListing = await newListing.save();
  console.log(savedListing);
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
  let { id } = req.params;
  let listings = await Listing.findById(id);
  if (!listings) {
    req.flash("error", "The listing you requested to edit does not exist!");
    return res.redirect("/listings");
  }

  let currentImageUrl = listings.image.url;
  currentImageUrl = currentImageUrl.replace("/upload", "/upload/h_300,w_250");
  res.render("listings/edit.ejs", { listings, currentImageUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;

  // Normalize single category string into an array
  if (
    req.body.listing &&
    req.body.listing.category &&
    !Array.isArray(req.body.listing.category)
  ) {
    req.body.listing.category = [req.body.listing.category];
  }

  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();

  let listing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.listing },
    { new: true }
  );

  // Always update map coordinates when location is edited
  if (response.body.features.length > 0) {
    listing.geometry = response.body.features[0].geometry;
  }

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
  }

  await listing.save();
  req.flash("success", "Updated Successfully!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Deleted Successfully!");
  res.redirect("/listings");
};

module.exports.searchListings = async (req, res) => {
  const searchQuery = (req.query.q || "").trim();
  let filter = {};

  if (searchQuery) {
    const regex = new RegExp(
      searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i"
    );
    filter = {
      $or: [
        { title: regex },
        { location: regex },
        { country: regex },
        { category: regex },
        { description: regex },
      ],
    };
  }

  const allListings = await Listing.find(filter);
  res.render("listings/index.ejs", { allListings, searchQuery });
};