import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// to handle the "Baton Pass" of form data (state from browser to server)
app.use(express.urlencoded({ extended: true }));

// the views
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//routing 3 webpages for each unit conversion
app.get("/", (req, res) => {
    res.render("converter", {
        title: "Length Converter",
        type: "length",
        result: null,
    });
})

app.get("/weight", (req, res) => {
    res.render("converter", {
        title: "Weight Converter",
        type: "weight",
        result: null,
    });
});

app.get("/temperature", (req, res) => {
    res.render("converter", {
        title: "Temperature Converter",
        type: "temperature",
        result: null,
    });
});

// logic placeholder for POST requests
app.post("/convert", (req, res) => {
    const { value, fromUnit, toUnit, type } = req.body;
    const numValue = parseFloat(value);
    let resultValue;

    if (type === "length") {
        // convert everything to meters (base unit)
        const toMeters = {
            meter: 1,
            kilometer: 1000,
            inch: 0.0254,
            foot: 0.3048,
            mile: 1609.34,
        };
        const meters = numValue * toMeters[fromUnit];
        // convert from meters to target unit
        resultValue = meters / toMeters[toUnit];
    } else if (type === "weight") {
        const toKg = {
            kilogram: 1,
            gram: 0.001,
            pound: 0.453592,
            ounce: 0.0283495,
        };
        const kg = numValue * toKg[fromUnit];
        resultValue = kg / toKg[toUnit];

    } else if (type === "temperature") {
        // temperature requires specific formulas (No base unit multiplier)
        if (fromUnit === "celsius" && toUnit === "fahrenheit") {
            resultValue = (numValue * 9/5) + 32;
        } else if (fromUnit === "fahrenheit" && toUnit === "celsius") {
            resultValue = (numValue - 32) * 5/9;
        } else {
            resultValue = numValue; // same unit conversion (e.g., celsius to celsius)
        }
    }
    res.render("converter", {
        title:`${type.charAt(0).toUpperCase() + type.slice(1)} Converter`,
        type,
        result: `${value} ${fromUnit} = ${resultValue.toFixed(2)} ${toUnit}`
    })
});

app.listen(PORT, () => {
    console.log(`🚀Server is running on http://localhost:${PORT}`);
})

