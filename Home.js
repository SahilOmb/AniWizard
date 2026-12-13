import React from 'react'
import Hero from '../hero/Hero';

// Pass the curly braces { movies } to receive the data correctly
function Home({ movies }) {
  return (
    <Hero movies={movies}/>
  )
}

export default Home;
