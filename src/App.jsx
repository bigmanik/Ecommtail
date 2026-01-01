 import Navbar from './components/Navbar'
  import HeroSection from './components/HeroSection'
  import TopProducts from './components/TopProducts'
  import FeatureSection from './components/featureSection'
  import Footer from './components/footer'


const App = () => {
  return (
 <div> 
  <Navbar />
   <HeroSection />
   <TopProducts />
   <div className="flex flex-col w-full lg:w-full m-auto"> 
   <FeatureSection
    title="Why Choose Us" description="we make online shopping safe, simple, and rewarding with top notch products, fast delivery and customer first service" 
   ctaTitle="Learn More" srcImg="/assets/first-feature.png" />

     <FeatureSection className="flex-row-reverse ml-24 mr-24 max-sm:ml-0 max-sm:mr-0 max-sm:flex"
      title="Shop By Category" description="Find Everything you need with just a  few Clicks" 
      ctaTitle="Browse Category" srcImg=" /assets/second.png"  />

    <FeatureSection
     title=" Trending Right Now" description=" Discover what's hot? Shop the products everyone is loving today "
      ctaTitle="View Best sellers" srcImg="/assets/third.png"  />

      <FeatureSection className="flex-row-reverse ml-24 mr-24 max-sm:ml-0 max-sm:mr-0 max-sm:flex" 
       title="Limited Time Deals" description="Grab exclusive Discounts and special offers before they are gone"
        ctaTitle=" Shop Deals" srcImg="/assets/four.png"  />

       <FeatureSection 
        title="Loved By Thousands" description="Amazing experience! The delivery was quick, and the product quality exceeded expectations" 
        ctaTitle="Shop Now" srcImg=" /assets/five.png"  />
</div>
 <Footer />

 </div>
 

  )
}

export default App;