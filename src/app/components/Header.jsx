"use client"
import ReactSvg from "./ReactSvg";
import {ShoppingBasket,User} from "lucide-react"
function Header({titre})
{
    return (
        <header className=" px-1 py-1 w-screen flex  justify-between  h-14 items-center">

            <div className="flex gap-2 items-center ">
                <ReactSvg taille="50px" /> 
                <h2 className="text-lg text-gray-800 font-extrabold  ">{titre}</h2>
            </div>
            <div className="flex gap-4">
                <button className="hover:bg-gray-200 p-1.5  focus:ring-2 rounded-md  ring-indigo-700">
                    <ShoppingBasket className="text-black " size={30}/>
                </button>

                <button className="hover:bg-gray-100  p-1.5 focus:ring-2 rounded-md ring-indigo-700 " >
                    <User className="text-black" size={30}></User>
                </button>
            </div>

        </header>
    );
}
export default Header;