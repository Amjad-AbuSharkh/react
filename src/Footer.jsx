function Footer() {
    return <>
        <div className="footer bg-[#2c3e50] py-15 text-white">
            <div className="container mx-auto flex flex-col items-start px-5 md:px-0 gap-5 md:flex-row md:flex md:justify-around md:items-center">
                <div className="item-one flex flex-col md:gap-4">
                    <h2 className="text-2xl font-semibold">Location</h2>
                    <div className="details text-[20px] flex flex-col">
                        <span>2215 John Daniel Drive</span>
                        <span>Clark, MO 65243</span>
                    </div>
                </div>
                <div className="item-two flex flex-col gap-4">
                    <h2 className="text-2xl font-semibold">Around the Web</h2>
                    <div className="icons md:flex md:flex-row md:gap-5">
                        <a href="#"><i class="fa-brands fa-facebook fa-2xl"></i></a>
                        <a href="#"><i class="fa-brands fa-twitter fa-2xl"></i></a>
                        <a href="#"><i class="fa-brands fa-linkedin-in fa-2xl"></i></a>
                        <a href="#"><i class="fa-brands fa-dribbble fa-2xl"></i></a>
                    </div>



                </div>
                <div className="item-three flex flex-col md:gap-4">
                    <h2 className="text-2xl font-semibold">About Freelancer</h2>
                    <div className="details text-[20px]">
                        <p>Freelance is a free to use, MIT licensed<br />Bootstrap theme created by
                            <a href="#" className="text-[#1abc9c] underline"> Start Bootstrap.</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <div className="copy-r py-4 bg-[#1a252f] text-white flex justify-center items-center text-[14px]">
            <h4>Copyright © Your Website 2023</h4>
        </div>
    </>
}
export default Footer;