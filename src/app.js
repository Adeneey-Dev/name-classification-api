const express = require("express");
const cors = require("cors");
const classifyRouter = require("./routes/classify");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Name Classification API is running" });
});

app.use("/api", classifyRouter);

app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Route not found" });
});

const app = require("./src/app");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
module.exports = app;
