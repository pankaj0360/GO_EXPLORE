require('dotenv').config();
const mongoose = require('mongoose');
const initData = require('./data'); // This exports { data: sampleListings }
const Listing = require('../models/listing');
const Company = require("../models/company");
const MONGO_URL = process.env.MONGO_URL;
console.log(MONGO_URL)
// Connect to MongoDB
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connection successful");

    await initDB(); // ✅ Call initDB after connection
  } catch (err) {
    console.log("Connection failed", err);
  }
}
main();

// Insert data into the database
const initDB = async () => {
  await Listing.deleteMany({});

  const filterOptions = ["Room", "Iconic citie", "Mountain", "Castle", "Amazing pool", "Camping", "Farm", "Arctic", "Dome", "Boat"];

  // Add owner and random filter field to each listing
  const fixedListings = initData.data.map((listing) => {
    const randomFilter = filterOptions[Math.floor(Math.random() * filterOptions.length)];
    return {
      ...listing,
      owner: "6881de32d21550571000610d",
      tag: randomFilter
    };
  });
 

  await Listing.insertMany(fixedListings);
  console.log("Data was initialized");
};




// const seedData = {
//   about: "Go Explore is an experience-first travel platform that connects explorers with one-of-a-kind stays, cultural destinations, and authentic adventures across India and beyond. Founded with a passion for travel and a desire to bring the joy of discovery to every individual, Go Explore curates a collection of unique places—from mountain cabins and heritage homes to domes under the stars. Our mission is rooted in creating not just stays, but stories that people remember forever.",

//   mission: "At Go Explore, our mission is to revolutionize the way people travel by making it more personal, immersive, and connected to the local environment. We aim to empower hosts and travelers alike, fostering community-driven tourism while preserving culture, sustainability, and trust. We believe travel should be about discovering not just places, but perspectives.",

//   stats: [
//     { label: "Verified Listings", value: "150+" },
//     { label: "Trusted Hosts", value: "80+" },
//     { label: "Cities & Regions", value: "30+" },
//     { label: "Monthly Active Users", value: "1,000+" },
//     { label: "Booking Success Rate", value: "95%" }
//   ],

//   team: [
//     { name: "Pankaj Kumar", role: "Founder & CEO", image: "pankaj.jpg" }
    
//   ],

//   contact: {
//     email: "support@GoExplore.com",
//     phone: "+91-7533052100",
//     address: "Go Explore Pvt. Ltd., 2th Floor, Ghaziabad, U.P, India -201002"
//   }
// };

// async function seedCompany() {
//   await Company.deleteMany({});
//   await Company.create(seedData);
//   console.log("Company data seeded ✅");
//   mongoose.connection.close();
// }

// seedCompany();
