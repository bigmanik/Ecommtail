const featureSection = ( {
    title,
     description, 
     ctaTitle, 
     className, 
     srcImg}) => {
    return ( 
        <div className= { ` mt-20 px-8  flex items-center xl:gap-0 gap-0 justify-center lg:justify-between flex-wrap ${className}  `}>
            <div  className="bg-wild-sand p-8 rounded-md ml-24 max-sm:ml-0">
                <img src={srcImg} alt="" srcset="" className="w-[20rem] h-100 object-contain max-sm:h-40" />
            </div>
            <div className=" flex flex-col items-start gap-4 justify-center w-120 mr-24"> 
                <span className="text-4xl font-bold">{title}</span>
                <span className=" text-base">{description}</span>
                <button className="bg-black text-white px-6 py-3 rounded-md font-medium">{ctaTitle}</button>
            </div>
        </div>
    
)};

export default featureSection;