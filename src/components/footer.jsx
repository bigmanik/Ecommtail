const footer = () =>{
    return(
        <div className=" bg-black text-white p-20 md:px-36 mt-16 flex flex-col">
            <span className=" text-lg font-medium ">EcommTail</span>
            <span className=" mt-8 hover:underline cursor-pointer">Visit Help Center</span>

            <div className="flex justify-between gap-2 mt-8 flex-wrap">
                <div>
                     <span className="text-lg font-medium ">Company</span>
              
                <div className="flex flex-col gap-3 mt-2">
                    <span className="text-sm">About Us </span>
                    <span className="text-sm"> Our Offereing</span>
                    <span className="text-sm"> Newsroom</span>
                    <span className="text-sm">Investor</span>
                </div>
                  </div>

                    <div>
                     <span className="text-lg font-medium ">Customer Support</span>
              
                <div className="flex flex-col gap-3 mt-2">
                    <span className="text-sm">FAQs </span>
                    <span className="text-sm"> Shopping and Delivery</span>
                    <span className="text-sm"> Returns and Refunds</span>
                    <span className="text-sm">Privacy Policy</span>
                </div>
                  </div>

                    <div>
                     <span className="text-lg font-medium ">Quick links</span>
              
                <div className="flex flex-col gap-3 mt-2">
                    <span className="text-sm">Home </span>
                    <span className="text-sm"> Shops</span>
                    <span className="text-sm"> BestSellers</span>
                    <span className="text-sm">Deals</span>
                </div>
                  </div>

                   <div>
                     <span className="text-lg font-medium ">Follow Us</span>
              
                <div className="flex flex-col gap-3 mt-2">
                    <span className="text-sm">Facebook </span>
                    <span className="text-sm"> Instagram</span>
                    <span className="text-sm"> Twitter/X</span>
                    <span className="text-sm">Pinterest</span>
                </div>
                  </div>
            </div>
        </div>
    )
};

export default footer;