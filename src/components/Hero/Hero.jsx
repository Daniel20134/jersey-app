import React, { useContext, useState } from 'react'
import './Hero.css'
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa6";
import { jerseyData, club_list } from '../../assets'
import { JerseyContext } from '../../context/jerseyContext'
import JerseyItem from '../JerseyItem/JerseyItem';




const Hero = () => {

  const { active, setActive } = useContext(JerseyContext)


  const jerseysToShow = active === null ? jerseyData : jerseyData.filter(jersey => jersey.club.toLowerCase() === club_list[active].name.toLowerCase())

  return (
    <div className='hero'>
      <h1 className='hero-heading'>Limited Edition Jerseys, Don’t Miss Out </h1>
      <p className='hero-subheading'>Exclusive designs, rare finds, and the hottest jerseys before they’re gone.</p>
      <div className='hero-jersey' >
        {
          jerseysToShow.filter((item, index) => item.kitType === "Standard")
            .map((item, index) => (
              <JerseyItem key={index} id={item.id} club={item.club} name={item.name} image={item.image} price={item.price} />

            ))
        }
      </div>




    </div>
  )
}

export default Hero
