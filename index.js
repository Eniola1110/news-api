// import packages

const express = require('express')
const axios = require('axios')
const cors = require('cors')
require('dotenv').config()

// set up server

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())
app.use(express.static('public'))

// api key and base url
const API_KEY = process.env.NEWS_API_KEY
const BASE_URL = 'https://gnews.io/api/v4'

// Route 1 - Get news

app.get('/api/news', async (req, res) => {
  const { category } = req.query
  try {
    const response = await axios.get(`${BASE_URL}/top-headlines`, {
      params: {
        lang: 'en',
        topic: category || 'general',
        // q: q,
        apikey: API_KEY
      }
    })
    res.json({
      status: 'success',
      totalResults: response.data.totalArticles,
      articles: response.data.articles
    })
  }
  catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
      details: error.response?.data
    })
  }
})

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`)
})