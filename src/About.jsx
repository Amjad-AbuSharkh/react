function About() {

    return <>
        <div className="about bg-[#1abc9c] py-15">
            <div className="container mx-auto flex flex-col justify-center items-center gap-4">
                <h2 className="text-2xl md:text-4xl font-semibold text-white">ABOUT</h2>
                <div className="star w-full flex justify-center items-center gap-2">
                    <div className="line w-15 md:w-30 h-0.5 bg-white"></div>
                    <div className="icns text-white">
                        <i class="fa-solid fa-star fa-xl"></i>
                    </div>
                    <div className="line w-15 md:w-30 h-0.5 bg-white"></div>
                </div>
                <div className="pargraph flex flex-col md:flex-row px-5 md:px-0 md:flex gap-4 md:justify-center">
                    <p className="text-[20px] text-white">Freelancer is a free bootstrap theme created by<br />Start Bootstrap.
                        The download includes the <br /> complete source files
                        including HTML, CSS, and <br /> JavaScript as well as optional
                        SASS stylesheets <br /> for easy customization.
                    </p>
                    <p className="text-[20px] text-white">
                        You can create your own custom avatar for the <br />
                         masthead, change the icon in the dividers, and add <br />
                          your email address to the contact form to <br />
                           make it fully functional!
                    </p>
                </div>
                <div className="btn">
                    <button className="text=[20px] text-white border-2 border-white px-10 py-3 rounded-md font-semibold hover:bg-white hover:text-black">Free Download</button>
                </div>
            </div>
        </div>
    </>
}
export default About;