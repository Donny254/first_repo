import React from 'react'
import ProductCardList from './components/ProductCardList'


 function Store() {
//  List of products to be displayed on the store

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
