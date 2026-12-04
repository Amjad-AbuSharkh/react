import myhero from './assets/avataaars.svg'


function Hero() {
    return <>
        <div className="hero bg-[#1ABC99] py-15">
            <div className="container mx-auto">
            <div className="flex flex-col items-center gap-3 md:gap-6">
                <img src={myhero} alt="avatars" className='w-30 h-30 md:w-60 md:h-60' />
                <h1 className='text-[22px] md:text-[44px] uppercase text-white font-semibold'>start bootstrap</h1>
                <div className="star w-full flex justify-center items-center gap-2">
                    <div className="line w-15 md:w-30 h-0.5 bg-white"></div>
                    <div className="icns text-white">
                        <i class="fa-solid fa-star fa-xl"></i>
                    </div>
                    <div className="line w-15 md:w-30 h-0.5 bg-white"></div>
                </div>
                <div className="list uppercase text-white font-semibold flex flex-col items-center md:flex md:flex-row md:gap-2 md:text-[20px]">
                    <span>graphic artist</span>
                    <span>-</span>
                    <span>web designer</span>
                    <span>-</span>
                    <span>IIIIustrator</span>
                </div>
            </div>
            </div>
        </div>
    </>
}
export default Hero;