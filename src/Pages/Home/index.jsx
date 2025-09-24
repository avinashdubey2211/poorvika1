import React from 'react'
import Categories from '../../ Categories'
import Electronic_page from '../../Electronic_page'
import Phone_page from '../../Phone_page'
import ProductSlider from '../../Home_Application '
import Laptop_Page from '../../Laptop_Page'
import LaptopCarousel from '../../LaptopCarousel'
import BrandSlider from '../../BrandSlider'
import Tv_Audio from '../../Tv_Audio'
import Television_Producd from '../../Television_Producd'
import Kitchen_Product from '../../Kitchen_Product'
import Test from '../../Test'
import Home_Product from '../../Home_Product'
import Smart_Technology from '../../Smart_Technology'
import Smart_Product from '../../Smart_Product'
import Personal_Care from '../../Personal_Care'
import ProductCarousel from '../../ProductCarousel'
import VideoCarousel from '../../VideoCarousel'
import Footer from '../../Footer'
import Categories_detail from '../../Categories_detail'
import ImageCarousel from '../../ImageCarousel'

import Laptop from '../../Laptop'
import Mobile5G from '../../Mobile5G'
import Images  from '../../Images'
import ImageCarousel2 from '../../ImageCarousel2'

const Home = () => {
  return (
  <>
        <ImageCarousel/>
        <Images/>
        <ImageCarousel2/>
    <Categories/>
    <Electronic_page/>
    <Phone_page/>
    <Mobile5G/>
    <ProductSlider/>
    <Laptop_Page/>
    <LaptopCarousel/>
    <BrandSlider/>
    <Tv_Audio/>
    <Television_Producd/>
    <Kitchen_Product/>
    <Test/>
    <Home_Product/>
    {/* <Home_Application/> */}
    <Smart_Technology/>
    <Smart_Product/>
    <Personal_Care/>
    <ProductCarousel/>
    <VideoCarousel/>
    <Footer/>
    {/* <Categories_detail/> */}
    {/* <Laptop/> 
     */}
    
  </>
  )
}

export default Home