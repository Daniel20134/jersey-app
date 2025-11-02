import React, { useContext, useState } from 'react'
import './ExploreMenu.css'
import { jerseyData, club_list } from '../../assets'
import { JerseyContext } from '../../context/jerseyContext'

const ExploreMenu = () => {

const {active ,setActive} = useContext(JerseyContext)



  return (
    <div className='menu'>
      <h1>Explore your favorite clubs kit</h1>

      {/* Clubs Section */}
      <div className='menu-clubs'>
        {club_list.map((item, index) => (
          <div key={index} className='menu_club'>
            <div
              onClick={() => {
                if (active === index) {
                  // Deselect → reset
                  setActive(null)
                } else {
                  // Select → filter
                  setActive(index)
                }
              }}
              className={`menu_club-logo ${active === index ? "active" : ""}`}
            >
              <img src={item.logo} alt={item.name} />
            </div>
            <p className='menu_club-name'>{item.name}</p>
          </div>
        ))}
      </div>

      {/* Filtered Jerseys Section
      <div className='filtered-clubs'>
        {filteredJerseys.map((item, index) => (
          <div key={index} className='jersey-item'>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div> */}
    </div>
  )
}

export default ExploreMenu
