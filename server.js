
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]); // Use Cloudflare and Google DNS servers
import "dotenv/config"; // Load environment variables from .env file
import express from "express";
import mongoose from "mongoose";



const app = express();

app.use(express.json());

async function connectDB() {
    console.log("Connecting to MongoDB...");
        // Atlas is far away: this can take a few seconds
        const uri = process.env.MONGODB_URI;
        await mongoose.connect(uri, { dbName: "ebd-bnb" });
        console.log("Connected to MongoDB");
    }

//Middleware 
//log every request 
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

//Database 


// The shape of one listing
const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
});

// The model: our handle on the "listings" collection
const Listing = mongoose.model("Listing", listingSchema);


//Model 
//Only code that touches listings array

async function getAllListings() {
  return Listing.find();
}

async function getListingById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Listing.findById(id);
}

async function addListing(data) {
  return Listing.create(data);
}

async function updateListing(id, data) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Listing.findByIdAndUpdate(id, data, {
    new: true,
  });
}

async function removeListing(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Listing.findByIdAndDelete(id);
}


// Controllers

async function handleGetAll(req, res) {
  res.json(await getAllListings());
}

async function handleGetOne(req, res) {
  const listing = await getListingById(req.params.id);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  res.json(listing);
}

async function handleCreate(req, res) {
  const data = req.body;
  res.status(201).json(await addListing(data));
}

async function handleUpdate(req, res) {
  const data = req.body;
  const listing = await updateListing(req.params.id, data);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  res.json(listing);
}

async function handleDelete(req, res) {
  const listing = await removeListing(req.params.id);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  res.status(204).send();
}




// Routes
app.get("/api/listings", handleGetAll);
app.get("/api/listings/:id", handleGetOne);
app.post("/api/listings", handleCreate);
app.put("/api/listings/:id", handleUpdate);
app.delete("/api/listings/:id", handleDelete);



await connectDB(); // no database, no server
app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});

