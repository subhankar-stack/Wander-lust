const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js")

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  image: {
    url: String,
    filename: String,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    min: 0,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  geometry: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    }
  },
  category: {
    type: [String],
    enum: [
      "trending",
      "home",
      "rooms",
      "mountains",
      "beachfront",
      "swimming-pool",
      "cabins",
      "camping",
      "castles",
      "farms",
      "arctic",
      "dining",
      "services",
      "experience",
    ],
    default: "home",
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  await Review.deleteMany({_id: {$in: listing.reviews}});
})

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
