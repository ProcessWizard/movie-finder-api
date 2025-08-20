const express = require('express')
const router = express.Router()
const movieController = require('../controllers/movieController')

router.get('/search', movieController.searchmovies)


 router.get('/movies/:id', movieController.id)



module.exports = router

