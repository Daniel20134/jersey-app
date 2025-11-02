import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import Hero from '../../components/Hero/Hero'
import Featured from '../../components/Featured/Featured'
import Footer from '../../components/Footer/Footer'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'


const Home = () => {
    return (
        <div className='homepage'>
            <div className='home'>
                <Navbar />
                <ExploreMenu />
                <Hero />
                <Featured />

            </div>
            <div className='home-footer'>  
                <Footer />
            </div>
        </div>

    )
}

export default Home
