// const axios = require('axios')
// const apiKey = process.env.OMDB_API_KEY 
// const baseUrl = 'https://www.omdbapi.com/'


// const searchMovies = async (req, res) => {
//    const movieName = req.query.name 

//   if (!movieName) {
//     return res.status(400).send('Missing movie name')
//   }

//   try {
//     const response = await axios.get(baseUrl, {
//       params: {
//         t: movieName,
//         apikey: apiKey
//       }
//     })

//     if (response.data.Response === 'False') {
//       return res.status(404).send('Movie not found')
//     }

//     const id = response.data.imdbID 
    
//     movieController.id(req, res, id)
//   } catch (error) {
//     console.error('Error fetching movie ID:', error.message)
//     res.status(500).send('Failed to retrieve movie ID')
//   }

  
// }
 
// const getMovieDetails = async (req, res) => {
//   const imdbID = req.params.id
 
// const omdbUrl = `https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`

//   try {
//     const response = await axios.get(omdbUrl)
//     const movieData = response.data
//     if (movieData.Response === 'False') {
//       return res.status(404).json({ error: 'Movie data not found' })
//     }

//     res.status(200).json(movieData)
//   } catch (error) {
//     console.error('Movie details error while fetching :', error.message)
//     res.status(500).json({ error: 'Fetch failed' })
//   }
// }
 

// module.exports = {
//   searchMovies, getMovieDetails
//   }