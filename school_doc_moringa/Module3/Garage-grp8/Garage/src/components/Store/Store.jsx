import React from 'react'
import PrductCardList from './components/ProductCardList'
import DarkMode from './components/DarkMode'
import SearchBar from './components/SearchBar'

 function Store() {
  return (
  <>
  <div className='store'>
     <div className="store-header">
        <h1>Auto Parts Store</h1>
        <p>Quality parts for your vehicle</p>
      </div>
      <SearchBar/>
      <div className='items-disply'>
         
      </div>
  </div>
  </>
  )
}
export default Store
