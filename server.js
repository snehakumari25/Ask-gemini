const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const PORT = 3001;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile("index.html", { root: "public" });
});

app.get("/about", (req, res) => {
    res.send("This is Ask Gemini AI Application!");
});

app.get("/courses", (req, res) => {
    const courses = ["JavaScript", "Node.js", "React"];
    res.json(courses);
});

app.get("/users/:id", (req, res) => {
    const userId = req.params.id;

    res.json({
        message: "User found successfully",
        userId: userId
    });
});

app.post("/api/ask", async (req, res) => {
    console.log("Ask API route called!");
    try {
        const userQuestion = req.body.question;

        if (!userQuestion || !userQuestion.trim()) {
            return res.status(400).json({
                error: "Please enter your question!"
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: "API key is missing!"
            });
        }

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                },

                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: userQuestion.trim()
                        }]
                    }]
                })
            }
        );

        console.log("Gemini API Status:", response.status);
        const data = await response.json();
        console.log("Gemini API Data:", data);

        if (!response.ok) {
            return res.status(500).json({
                error: data.error?.message || "Gemini API Error!"
            });
        }

        const aiAnswer = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!aiAnswer) {
            return res.status(500).json({
                error: "No answer received from Gemini!"
            });
        }
        res.json({
            success: true,
            answer: aiAnswer
        });

    } catch (error) {

        console.log("Server Error:", error);

        res.status(500).json({
            error: error.message || "Something went wrong!"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Ask Gemini server running on port ${PORT}`);
});


