const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().trim().required(),
    description: Joi.string().trim().required(),
    location: Joi.string().trim().required(),
    country: Joi.string().trim().required(),
    price: Joi.number().required().min(0),
    image: Joi.string().allow("", null),
    category: Joi.alternatives()
      .try(
        Joi.array()
          .items(
            Joi.string().valid(
              "home",
              "trending",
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
              "experience"
            )
          )
          .min(1),
        Joi.string().valid(
          "home",
          "trending",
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
          "experience"
        )
      )
      .required(),
  }).required(),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().trim().required(),
  }).required(),
});