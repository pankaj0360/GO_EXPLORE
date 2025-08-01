const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review");
const { required } = require("joi");
const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url: String,
    filename: String
  },
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
    type: Schema.Types.ObjectId,   
    ref: "Review",
  }
 ],
 owner:{
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  geometry: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  tag :{
    type: String,
    enum: ["Room", "Iconic citie", "Mountain", "Castle", "Amazing pool", "Camping", "Farm", "Arctic", "Dome", "Boat"],
    required: true
  }
});


listingSchema.post("findOneAndDelete", async (listing)=>{
  if(listing){
  await Review.deleteMany({_id: { $in: listing.reviews } });
  }
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;