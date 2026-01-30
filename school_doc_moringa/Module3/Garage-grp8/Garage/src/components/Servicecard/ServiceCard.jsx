import React from 'react'
import "./ServiceCard.css"
import ServiceList from './components/ServiceList'
import SearchBar from './components/SearchBar'



//  destructured hence passed the service in calibracket
 function ServiceCard({services}) {

    function handleClick(event){
        console.log(event)
        console.log("New Booking Available")

    }
  return (
    <>
    <div>
        {/* <SearchBar/> */}
    </div>
    <div className='service-card'>
        <img src={services.img} alt=''/>
        <h3> {services.title}</h3>
        <p>{services.description}</p>
        <button className='bttn' onClick={handleClick}>Book Now</button>
    </div>

    </>
  )
}
export default ServiceCard
