import React from "react";

import AboutImage from '../assets/mainImage.png';

function About(){
    return(
        <>
        <section className="mt-[60px]">
            <div className="w-[1440px] m-auto flex">
                <div className="w-[50%]">
                   <img src={AboutImage} alt="" />
                </div>
                <div className="w-[50%]">
                    <h2 className="text-[40px] font-bold">ABOUT ME</h2>
                    <p className="w-[90%] mt-[15px]">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat odit reiciendis deleniti odio quibusdam unde distinctio quia eius sunt, non libero adipisci id voluptas sint recusandae minima. Necessitatibus, veritatis harum?Lorem ipsum dolor sit, amet consectetur adipisicing elit. Obcaecati alias dicta officiis, totam tempora qui voluptatibus?<br/><br/> Dolore obcaecati reiciendis impedit! Ipsam corrupti veniam molestiae temporibus architecto obcaecati nisi odit consequuntur? Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor ipsam vitae magnam voluptatum. Temporibus, cumque non! Beatae saepe, sapiente labore minus neque culpa eos unde ducimus magnam, sequi, esse atque! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur fuga hic enim cupiditate aliquid explicabo delectus sapiente iusto accusamus architecto quas vero doloribus adipisci, repellendus iste, quam deleniti natus aliquam <br/><br/> Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum cupiditate inventore distinctio quidem reiciendis aliquam expedita recusandae non, quibusdam sunt aperiam officiis molestiae natus modi beatae delectus.</p>
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-6 pl-6 rounded-xl mt-10 !mt-[50px] transform transition-transform duration-300 easy-in-out hover:scale-110">See My Projects 📚</button>
                </div>
            </div>
        </section>
        </>
    )
}

export default About;