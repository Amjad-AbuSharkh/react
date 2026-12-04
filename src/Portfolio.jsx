import item_one from './assets/cabin.png'
import item_two from './assets/cake.png'
import item_three from './assets/circus.png'
import item_four from './assets/game.png'
import item_five from './assets/safe.png'
import item_six from './assets/submarine.png'

function Portfolio() {


    return <>
        <div className="portfolio flex flex-col items-center py-15 gap-4">
            <h2 className="text-2xl md:text-4xl font-semibold text-[#2c3e50]">PORTFOLIO</h2>
            <div className="flex items-center gap-2">
                <div className="w-15 md:w-30 h-0.5 bg-[#2c3e50]"></div>
                <div className="icns">
                    <i class="fa-solid fa-star fa-xl text-[#2c3e50]"></i>
                </div>
                <div className="line w-15 md:w-30 h-0.5 bg-[#2c3e50]"></div>
            </div>
            <div className="items container mx-auto px-5 md:px-0 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="item-one">
                    <img src={item_one} alt=""  />
                </div>
                <div className="item-two ">
                    <img src={item_two} alt="" />
                </div>
                <div className="item-three ">
                    <img src={item_three} alt="" />
                </div>
                <div className="item-four ">
                    <img src={item_four} alt="" />
                </div>
                <div className="item-five ">
                    <img src={item_five} alt="" />
                </div>
                <div className="item-six">
                    <img src={item_six} alt="" />
                </div>
            </div>
        </div>
    </>

}
export default Portfolio;