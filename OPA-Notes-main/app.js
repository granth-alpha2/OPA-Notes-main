const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const OPA_URL = process.env.OPA_URL || "http://localhost:8181/v1/data/auth/allow";
const PORT = process.env.PORT || 3000;

// Function to ask OPA
async function checkAccess(input) {
  const response = await axios.post(OPA_URL, { input });
  return response.data.result === true;
}

// Public Route
app.get("/", (req, res) => {
  res.send("API is running");
});

// Protected Route
app.post("/secure", async (req, res) => {
  try {
    const { user, resource, action, resource_owner_id } = req.body;

    if (!user || typeof user !== "object") {
      return res.status(400).json({ error: "Request body must include a user object" });
    }

    const input = { user };
    if (resource !== undefined) input.resource = resource;
    if (action !== undefined) input.action = action;
    if (resource_owner_id !== undefined) input.resource_owner_id = resource_owner_id;

    const allowed = await checkAccess(input);

    return allowed
      ? res.json({ message: "Access Granted" })
      : res.status(403).json({ message: "Access Denied" });
  } catch (err) {
    console.error("Authorization request failed:", err.message);
    return res.status(500).json({ error: "Authorization service error" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});