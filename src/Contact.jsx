function Contact() {

    return <>
        <div className="contact py-15">
            <div className="container mx-auto flex flex-col px-5 sm:px-0 sm:flex sm:flex-col sm:items-center gap-4">
                <h2 className="text-3xl font-semibold sm:text-5xl">Contact Me</h2>
                <div className="hidden sm:flex items-center gap-2">
                    <div className="w-15 md:w-30 h-0.5 bg-[#2c3e50]"></div>
                    <div className="icns">
                        <i class="fa-solid fa-star fa-xl text-[#2c3e50]"></i>
                    </div>
                    <div className="line w-15 md:w-30 h-0.5 bg-[#2c3e50]"></div>
                </div>
                <form action="" className="flex flex-col gap-5 w-[50%] items-start">
                    <label htmlFor="name"></label>
                    <input type="text" id="name" placeholder="Full Name" className="text-2xl border-none outline-none" />
                    <div className="line w-full h-0.5 bg-[#ced4da]"></div>
                    <label htmlFor="email"></label>
                    <input type="email" id="email" placeholder="Email Adress" className=" text-2xl border-none outline-none" />
                    <div className="line w-full h-0.5 bg-[#ced4da]"></div>
                    <label htmlFor="phone"></label>
                    <input type="text" id="phone" placeholder="Phone Number" className=" text-2xl border-none outline-none" />
                    <div className="line w-full h-0.5 bg-[#ced4da]"></div>
                    <label htmlFor="text"></label>
                    <input type="text" id="text" placeholder="Message" className=" text-2xl border-none outline-none" />
                    <div className="line w-full h-0.5 bg-[#ced4da]"></div>
                </form>
                <div className="send w-[50%]">
                    <button className="bg-[#6ad3bf] py-3 cursor-pointer px-7 rounded-md text-white">Send</button>
                </div>
            </div>
        </div>
    </>
}
export default Contact;