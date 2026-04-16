const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Name Classification API is running" });
});

app.get("/api/classify", async (req, res) => {
  const { name } = req.query;

  if (name === undefined || name === "") {
    return res
      .status(400)
      .json({ status: "error", message: "Missing or empty name parameter" });
  }

  if (typeof name !== "string") {
    return res
      .status(422)
      .json({ status: "error", message: "name must be a string" });
  }

  try {
    const response = await axios.get(
      `https://api.genderize.io/?name=${encodeURIComponent(name)}`,
      { timeout: 4500 },
    );
    const { gender, probability, count } = response.data;

    if (!gender || count === 0) {
      return res.status(200).json({
        status: "error",
        message: "No prediction available for the provided name",
      });
    }

    const is_confident = probability >= 0.7 && count >= 100;

    return res.status(200).json({
      status: "success",
      data: {
        name: name.toLowerCase(),
        gender,
        probability,
        sample_size: count,
        is_confident,
        processed_at: new Date().toISOString(),
      },
    });
  } catch (error) {
    if (error.response) {
      return res.status(502).json({
        status: "error",
        message: "Upstream API error. Please try again later.",
      });
    }
    return res
      .status(500)
      .json({ status: "error", message: "Internal server error" });
  }
});

app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Route not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
