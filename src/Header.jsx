function Header() {

    return <>

        <header className="py-7 text-white font-bold bg-[#2c3e50]">
            <div className="container mx-auto flex items-center px-4 md:px-0">
                <div className="logo w-full">
                    <a href="#" className="uppercase">Start Bootstrap</a>
                </div>
                <nav className="w-full hidden md:block">
                    <ul className="flex gap-5 uppercase justify-end">
                        <li>portfolio</li>
                        <li>about</li>
                        <li>contact</li>
                    </ul>
                </nav>
                <div className="menu block md:hidden">
                    <i class="fa-solid fa-bars fa-xl"></i>
                </div>
            </div>
        </header>
    </>

}
export default Header;