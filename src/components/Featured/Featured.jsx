import React from 'react'
import './Featured.css'
import { jerseyData  } from '../../assets'
import FeaturedItem from '../FeaturedItem/FeaturedItem'

const Featured = () => {
  return (
    <div className='featured'>
      <h1>
        Our Best Picks
      </h1>
      <div className='featured-jersey'>
         {
            jerseyData.filter((item ,index) => item.kitType === "Featured" )
            .map((jersey , index) => (
              <FeaturedItem image={jersey.image} name={jersey.name} price={jersey.price} id={jersey.id} key={index} />
            ))
         }
      </div>


    </div>
  )
}

export default Featured
