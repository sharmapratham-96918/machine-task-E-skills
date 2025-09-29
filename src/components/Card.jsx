import React from 'react'

const Card = ({movie}) => {
  return (
   <div className="bg-white rounded shadow overflow-hidden">
          <img
            src={movie.primaryImage.url}
            alt="Movie Title"
            className="w-full "
          />
          <div className="p-4">
            <h2 className="font-bold text-lg">Movie : {movie.primaryTitle}</h2>
            <p className="text-gray-600">{movie.startYear}</p>
            <p className="text-sm mt-2 text-gray-700">{movie.genres[0]}</p>
          </div>
        </div>  )
}

export default Card
