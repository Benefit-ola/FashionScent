
import Hero from '../Component/HeroSection/Hero'

import BrandsBar from '../Component/BrandsBar'

import ProductList from '../Component/Product/ProductList'
import BrowseList from './BrowseList'
import RateReview from './RateReview'


const HomePage = () => {
  return (
    <div>
      <Hero/>
      <BrandsBar/>
     <ProductList/>
     <RateReview/>
     <BrowseList/>
     
    </div>
  )
}

export default HomePage
