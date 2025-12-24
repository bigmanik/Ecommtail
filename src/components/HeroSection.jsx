const HeroSection = () =>{
    return (
        <div className=" flex items-center justify-center gap-0 lg:gap-0 lg:justify-between w-[82%] m-auto mt-28 lg:flex-nowrap flex-wrap"> 
            <div className="flex flex-col gap-4 w-full">
                <span className=" text-[3.25rem] font-medium" > Shop smarter & better with EcommTail</span>
                <span className="w-full lg:w-152"> Discover tons of products, each careflly selected for quality,
                    style, and value bringing everything you need and love into
                    one convenient place..
                </span>

                <div className=" flex gap-4 mt-8">
                    <button className="bg-black text-white px-8 py-3 rounded-md font-medium cursor-pointer hover:bg-black/90"> Shop Now</button>
                    <button className="bg-black text-white px-8 py-3 rounded-md font-medium cursor-pointer hover:bg-black/90">Explore Deals</button>
                </div>
            </div>
               <img src="/assets/hero-image.png" alt="img" srcset="" className="w-[20rem] lg:w-120 lg:h-100" />

        </div>
    )
}

export default HeroSection;