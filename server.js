const express = require("express");
const app = express();
const path = require("path");
const multer = require("multer");

app.get("/", (req, res) => {
    res.sendFile("index.html", { root: "./" });
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname).toLowerCase());
    }
});

const fileFilter = (req, file, cb) => {

    const fileTypes = /jpg|jpeg|png|pdf/;

    const extName = fileTypes.test(path.extname(file.originalname).toLowerCase());
    const mimeType = fileTypes.test(file.mimetype);

    if (mimeType && extName) {
        cb(null, true);
    } else {
        cb(new Error("Invalid image extension"), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter
});

app.post("/upload", upload.array("productImage", 5), (req, res) => {

    const uploadedFiles = req.files.map(file => file.filename);

    res.send("Image uploaded successfully")
});

app.listen(3000, () => {
    console.log("Server started at port 3000 🚀");
});