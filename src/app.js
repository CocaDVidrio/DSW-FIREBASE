const express = require("express");
const userRoutes = require("./routes/users.routes");
const app = express(); 
app.use(express.json()); //JSON
app.get("/", (req, res) => {
    res.status(200).json({ status: "ok" });
});
app.use("/api/users", userRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});