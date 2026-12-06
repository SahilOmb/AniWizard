import React from 'react';
import './Hero.css';
import Carousel from 'react-material-ui-carousel';
import { Paper } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlay, faCommentDots } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from 'react-router-dom';

const Hero = ({ movies }) => {
  const navigate = useNavigate();

  function reviews(movieId) {
    navigate(`/Reviews/${movieId}`);
  }

  return (
    <div className='movie-carousel-container'>
      <Carousel
        navButtonsAlwaysVisible={true}
        indicators={true}
        animation="fade"
        interval={6000}
      >
        {movies?.map((movie) => {
          return (
            <Paper key={movie.imdbId} elevation={0} sx={{ backgroundColor: 'transparent' }}>
              <div className='movie-card-container'>
                <div
                  className='movie-card'
                  style={{ '--img': `url(${movie.backdrops?.[0]})` }}
                >
                  <div className='movie-detail'>
                    <div className='movie-poster'>
                      <img src={movie.poster} alt={movie.title} />
                    </div>

                    <div className='movie-info'>
                      <div className='movie-meta'>
                        {movie.releaseDate && (
                          <span className='release-badge'>{movie.releaseDate}</span>
                        )}
                        {movie.genres?.map((genre, idx) => (
                          <span key={idx} className='genre-pill'>
                            {genre}
                          </span>
                        ))}
                      </div>

                      <h1 className='movie-title'>{movie.title}</h1>

                      <div className='movie-buttons-container'>
                        {movie.trailerLink && (
                          <Link
                            to={`/Trailer/${movie.trailerLink.substring(
                              movie.trailerLink.length - 11
                            )}`}
                            className='play-btn'
                          >
                            <FontAwesomeIcon icon={faCirclePlay} className='btn-icon' />
                            <span>Watch Trailer</span>
                          </Link>
                        )}

                        <button
                          className='review-btn'
                          onClick={() => reviews(movie.imdbId)}
                        >
                          <FontAwesomeIcon icon={faCommentDots} className='btn-icon' />
                          <span>Reviews</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Paper>
          );
        })}
      </Carousel>
    </div>
  );
};

export default Hero;
