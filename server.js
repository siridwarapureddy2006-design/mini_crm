const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://admin:admin123@cluster0-shard-00-00.hbcfxkd.mongodb.net:27017,cluster0-shard-00-01.hbcfxkd.mongodb.net:27017,cluster0-shard-00-02.hbcfxkd.mongodb.net:27017/crm?ssl=true&replicaSet=atlas-xxxxx-shard-0&authSource=admin&retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const LeadSchema = new mongoose.Schema({
    name: String,
    email: String,
    status: String
});

const Lead = mongoose.model("Lead", LeadSchema);

// Routes

// Add Lead
app.post("/add", async (req, res) => {
    const lead = new Lead(req.body);
    await lead.save();
    res.send("Lead Added");
});

// Get Leads
app.get("/leads", async (req, res) => {
    const leads = await Lead.find();
    res.json(leads);
});

// Update Lead
app.put("/update/:id", async (req, res) => {
    await Lead.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// Delete Lead
app.delete("/delete/:id", async (req, res) => {
    await Lead.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.listen(5000, () => console.log("Server running"));