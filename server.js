const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

const mongoUrl = "mongodb://localhost:27017";
const databaseName = "saudiTourismDB";
const collectionName = "places";

const client = new MongoClient(mongoUrl);

app.get("/api/places", async (req, res) => {
    try {
        await client.connect();

        const database = client.db(databaseName);
        const placesCollection = database.collection(collectionName);

        const places = await placesCollection.find({}).toArray();

        res.json({
            statusCode: 200,
            data: places,
            message: "Tourist places retrieved successfully"
        });
    } catch (error) {
        console.error("Database error:", error);

        res.status(500).json({
            statusCode: 500,
            data: [],
            message: "Unable to retrieve tourist places"
        });
    }
});

app.listen(port, () => {
    console.log("App listening to: " + port);
});