const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

// 🔗 MongoDB URL
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

let db, resumes;

// ✅ Connect to MongoDB
async function connectDB() {
    try {
        await client.connect();
        console.log("MongoDB Connected");
        db = client.db("resumeDB");
        resumes = db.collection("resumes");
    } catch (err) {
        console.log("Error connecting:", err);
    }
}
connectDB();


// ➕ CREATE resume
app.post("/resume", async (req, res) => {
    try {
        const result = await resumes.insertOne(req.body);
        res.json({ message: "Saved", data: result });
    } catch (err) {
        res.json({ error: err.message });
    }
});


// 📥 GET all resumes
app.get("/resume", async (req, res) => {
    try {
        const data = await resumes.find().toArray();
        res.json(data);
    } catch (err) {
        res.json({ error: err.message });
    }
});


// 🔍 GET one resume
app.get("/resume/:id", async (req, res) => {
    try {
        const data = await resumes.findOne({
            _id: new ObjectId(req.params.id)
        });
        res.json(data);
    } catch (err) {
        res.json({ error: err.message });
    }
});


// ✏️ UPDATE resume
app.put("/resume/:id", async (req, res) => {
    try {
        const result = await resumes.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.json(result);
    } catch (err) {
        res.json({ error: err.message });
    }
});


// ❌ DELETE resume
app.delete("/resume/:id", async (req, res) => {
    try {
        const result = await resumes.deleteOne({
            _id: new ObjectId(req.params.id)
        });
        res.json(result);
    } catch (err) {
        res.json({ error: err.message });
    }
});


// 🚀 Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});