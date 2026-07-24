const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

const touristPlaces = [
    {
        title: "AlUla",
        description: "AlUla is famous for its ancient rock formations, archaeological sites, and beautiful desert landscapes.",
        image: "images/alula.jpg"
    },
    {
        title: "Diriyah",
        description: "Diriyah is a historic area near Riyadh and is known for its traditional architecture and cultural importance.",
        image: "images/diriyah.jpg"
    },
    {
        title: "Edge of the World",
        description: "The Edge of the World offers dramatic cliffs and wide desert views outside Riyadh.",
        image: "images/edge.jpg"
    }
];

app.get("/api/places", (req, res) => {
    res.json({
        statusCode: 200,
        data: touristPlaces,
        message: "Tourist places retrieved successfully"
    });
});

app.listen(port, () => {
    console.log("App listening to: " + port);
});