const express = require('express');
const musicController = require("../controlers/music.controller");
const multer = require("multer")
const authMiddlewere = require("../middleweres/auth.middlewere")

const upload = multer({ 
    storage: multer.memoryStorage()
 })
const router = express.Router();

router.post("/upload", authMiddlewere.authArtist, upload.any(), musicController.createMusic);

router.post("/album",authMiddlewere.authArtist,musicController.createAlbum) 

router.get("/", authMiddlewere.authUser,musicController.getAllMusics) 

router.get("/albums", authMiddlewere.authUser, musicController.getAllAlbums)

router.get("/albums/:albumId", authMiddlewere.authUser, musicController.getAlbumById) 

module.exports = router;