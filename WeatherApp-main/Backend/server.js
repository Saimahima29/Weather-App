import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public"))); // for CSS/images

// Route to show weather form
app.get("/", (req, res) => {
  res.render("index", { weather: null, error: null });
});

// Route to fetch weather
app.post("/weather", async (req, res) => {
  const city = req.body.city;
  if (!city) return res.render("index", { weather: null, error: "City is required" });

  try {
    const apiKey = process.env.WEATHER_API_KEY;
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    res.render("index", { weather: response.data, error: null });
  } catch (error) {
    res.render("index", { weather: null, error: "City not found or API issue" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
