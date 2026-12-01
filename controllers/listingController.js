
import {
  getAllListings,
  getListingById,
  addListing,
  updateListing,
  removeListing,
} from "../models/Listing.js";

// Get all listings
export async function handleGetAll(req, res) {
  res.json(await getAllListings());
}

// Get one listing
export async function handleGetOne(req, res) {
  const listing = await getListingById(req.params.id);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  res.json(listing);
}

// Create a listing
export async function handleCreate(req, res) {
  try {
    const data = req.body;
    res.status(201).json(await addListing(data));
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: error.message });
  }
}

// Update a listing
export async function handleUpdate(req, res) {
  const data = req.body;
  const listing = await updateListing(req.params.id, data);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  res.json(listing);
}

// Delete a listing
export async function handleDelete(req, res) {
  const listing = await removeListing(req.params.id);

  if (!listing) {
    return res.status(404).json({ message: "Listing not found" });
  }

  res.status(204).send();
}
