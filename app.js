// Import Express
const express = require("express");
const app = express();

// 🔹 Middleware to parse form data (req.body)
app.use(express.urlencoded({ extended: true }));

// 🔹 Middleware to serve static files (CSS, JS)
app.use(express.static("public"));

// 🔹 Route: Home page with HTML form
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

// 🔹 Route: Handle form submission and calculate BMI
app.post("/calculate-bmi", (req, res) => {
    const weight = parseFloat(req.body.weight); // Get weight from form
    let height = parseFloat(req.body.height);   // Get height from form

    // 🔹 Check for valid input
    if (!weight || weight <= 0) {
        return res.send("Please enter a valid weight!");
    }
    if (!height || height <= 0) {
        return res.send("Please enter a valid height!");
    }

    // 🔹 Convert cm to meters if user entered height > 3 (assuming cm)
    if (height > 3) {
        height = height / 100;
    }

    // 🔹 Calculate BMI
    const bmi = weight / (height * height);

    // 🔹 Determine BMI category
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal weight";
    else if (bmi < 30) category = "Overweight";
    else category = "Obesity";

    // 🔹 Send result to browser (fetch will display it on page)
    res.send(`Your BMI is ${bmi.toFixed(2)} — ${category}`);
});

// 🔹 Start server on port 3000
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
