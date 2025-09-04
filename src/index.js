import { engine } from "express-handlebars";
import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

// Needed for ES modules to get __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, "public")));

// template engine
app.engine(".hbs", engine({ extname: ".hbs" }));
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "resources", "views"));

// logger http
app.use(morgan("combined"));

app.get("/", (req, res) => {
  return res.render("home");
});

app.get("/pages", (req, res) => {
  return res.render("pages");
});
app.listen(port, () => console.log("listening to port " + port));
