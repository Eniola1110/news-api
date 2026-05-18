const { createApp} = Vue

  createApp({
    data() {
      return {
        articles: [],
        searchQuery: '',
        activeCategory: 'general',
        loading: false,
        error: null,
        categories: [
          'general',
          'business',
          'technology',
          'sports',
          'health',
          'entertainment',
          'science',
          'world'
        ]
      }
    },
    mounted() {
      this.fetchByCategory('general')
    },
    
    methods: {
      async fetchByCategory(category) {
        this.activeCategory = category
        this.loading = true
        this.error = null
        this.articles = []

        try {
          const response = await fetch(
            `http://localhost:3000/api/news?category=${category}`
          )
          const data = await response.json()

          if (data.status === 'success') {
            this.articles = data.articles
          }
          else {
            this.error = 'Could not load news. Try again.'
          }
        }
        catch (err) {
          this.error = 'Make sure your backend server is running.'
        }
        finally {
          this.loading = false
        }
      },
      
      async searchNews() {
        if (!this.searchQuery) return
        this.activeCategory = ''
        this.loading = true
        this.error = null
        this.articles = []

        try {
          const response = await fetch(
            `http://localhost:3000/api/search?q=${this.searchQuery}`
          )
          const data = await response.json()

          if (data.status === 'success') {
            this.articles = data.articles
          }
          else {
            this.error = 'search failed. Try again.'
          }
        }
        catch (err) {
          this.error = 'Make sure your backend server is running.'
        }
        finally {
          this.loading = false
        }
      }
    }
}). mount('#app')