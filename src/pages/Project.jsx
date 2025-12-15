import React from "react";
import project from '../assets/project.png';

const data = [
{projectName : "project 1" , description : "hello from project 1"}
];


function Project(){
    return(
        <>
        <section className="bg-gray-300 m-auto mt-[60px]">
            <div className="w-[1440px] m-auto pt-20 pb-20">
            <h1 className="text-center text-[40px] font-bold">A Glimpse Into My Work</h1>
            <p className="text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore magnam iusto voluptatem natus soluta laborum rem provident</p>
            
            <div className="grid grid-cols-4 gap-8 m-auto mt-[45px]">
        
                <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out w-full">View Project📖</button>
                    </div>
                    </div>
                </div>
                 <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">More Detail 📖</button>
                    <button className="bg-green-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">View Project ↗️</button>
                    </div>
                    </div>
                </div>
                 <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">More Detail 📖</button>
                    <button className="bg-green-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">View Project ↗️</button>
                    </div>
                    </div>
                </div>
                 <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">More Detail 📖</button>
                    <button className="bg-green-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">View Project ↗️</button>
                    </div>
                    </div>
                </div>
                 <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">More Detail 📖</button>
                    <button className="bg-green-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">View Project ↗️</button>
                    </div>
                    </div>
                </div>
                 <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">More Detail 📖</button>
                    <button className="bg-green-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">View Project ↗️</button>
                    </div>
                    </div>
                </div>
                 <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">More Detail 📖</button>
                    <button className="bg-green-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">View Project ↗️</button>
                    </div>
                    </div>
                </div>
                 <div className="border rounded-xl transform hover:scale-110 duration-300 easy-in-out transition-transform cursor-pointer">
                    {/* <img src={project} alt="project" className="w-[100%] h-[250px] "/> */}
                    <div className="w-full h-[250px] bg-cover bg-center bg-no-repeat rounded-tl-xl rounded-tr-xl" style={{ backgroundImage: `url(${project})` }}></div>
                    <div className="p-3">
                    <h1 className="text-[25px] font-bold text-center">Project 1</h1>
                    <p className="text-gray-800 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti aperiam nobis.</p>
                    <div className="gap-3 flex">
                    <button className="bg-indigo-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">More Detail 📖</button>
                    <button className="bg-green-600 text-white pt-3 pb-3 pr-4 pl-4 rounded-xl !mt-[10px] transform transition-transform duration-300 easy-in-out hover:scale-110">View Project ↗️</button>
                    </div>
                    </div>
                </div>
        
            </div>
            </div>
        </section>
        </>
    )
}

export default Project;