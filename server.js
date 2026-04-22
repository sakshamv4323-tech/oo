const express = require("express");
const app = express();
const path = require("path");

const data = require("./results.json");

// VERY IMPORTANT
app.use(express.static(path.join(__dirname, "public")));

app.get("/get-result", (req, res) => {
  const roll = req.query.roll;

  if (data[roll]) {
    res.json(data[roll]);
  } else {
    res.json({ error: "not found" });
  }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});