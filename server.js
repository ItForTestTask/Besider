// Быстренький сервер на express. Не ожидал что такое понадобится, так что строго не судите)

require('dotenv').config();
const express = require("express");

const app = express();
const PORT = 5000;

app.get("/api/articles", async (req, res) => {
    try {
      
        const { year, month } = req.query;
        if (!year || !month) return res.status(400).json({ error: "Missing year or month" });

        const url = `https://api.nytimes.com/svc/archive/v1/${year}/${month}.json?api-key=${process.env.NYT_API_KEY}`;
        console.log("Fetching:", url);

        const response = await fetch(url);
        const contentType = response.headers.get("content-type") || "";
        const text = await response.text();

        if (!contentType.includes("application/json")) {
            console.error("NYT API returned non-JSON:", text.slice(0, 300));
            return res.status(502).send(text);
        }

        const data = JSON.parse(text);
        res.json(data);

    } catch (err) {
        console.error("Server error:", err);
        res.status(500).json({ error: "Failed to fetch articles" });
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
});
