import React from "react";

function Header() {
    return(
        <>
        <section className="flex w-100% p-10 justify-center">
            <div className="backdrop-blue bg-gray-300 w-[1440px] flex p-5 rounded-[100px]">
            <div className="w-[25%] flex flex-col items-center justify-center">
                <h1 className="text-[25px] text-indigo-600 font-bold cursor-pointer">VISHAL CHOUDHARY</h1>
            </div>

            <div className="w-[60%] flex flex-col center justify-center align-center items-center">
                <div className="">
                <ul className="flex gap-10 text-gray-800 cursor-pointer">
                    <li className="hover:text-indigo-600">Home</li>
                    <li className="hover:text-indigo-600">About Me</li>
                    <li className="hover:text-indigo-600">Projects</li>
                    <li className="hover:text-indigo-600">Experience</li>
                    <li className="hover:text-indigo-600">Technology</li>
                    <li className="hover:text-indigo-600">Contact</li>
                </ul>
                </div>
            </div>

            <div className="w-[15%] flex flex-col center justify-center align-center items-center">
                <button className="center bg-indigo-400 text-white pt-3 pl-7 pr-7 pb-3 rounded-[300px] shadow hover:bg-indigo-500 transition">Whatsapp me</button>
            </div>
            </div>
        </section>
        </>
    )
}

export default Header;