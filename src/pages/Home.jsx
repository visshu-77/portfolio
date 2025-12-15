import React from "react";

import mainImage from '../assets/mainImage.png';
import dummy from '../assets/dummy.png';

import '../style/Home.css';

function Home() {
    return(
        <>
        <section className="default_background mt-[-200px]">
        <div className="w-[1440px] m-auto flex">
        <div className="m-auto pt-[300px] h-[840px]">
            <h1 className="font-heading font-bold center text-white text-[40px]">HEY THERE! I'M VISHAL</h1>
            <h1 className="font-heading font-bold center text-white text-[70px] animate-slide-left">SOFTWARE <span className="">DEVELOPER!</span></h1>


            <p className="text-white text-[18px]">Bridging the gap between ideas and innovation with code</p>
            <button className="bg-white text-indigo-600 pt-3 pb-3 pr-6 pl-6 rounded-xl !mt-[50px] transform transition-transform easy-in-out duration-300 hover:scale-110">Call Directly 📞</button>
            <button className="bg-white text-indigo-600 pt-3 pb-3 pr-6 pl-6 rounded-xl m-10 !mt-[50px] transform transition-transform duration-300 easy-in-out hover:scale-110">Explore More 👇</button>
        </div>
        <div className="m-auto">
            <img src={dummy} alt="" />
        </div>
        </div>
        </section>
        </>
    )   
}

export default Home;