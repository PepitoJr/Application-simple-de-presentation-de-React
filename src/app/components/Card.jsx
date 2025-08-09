"use client"
import Link from 'next/link';
import ReactSvg from "./ReactSvg";
import {Book,Plus} from 'lucide-react';
function Card({nom,categorie,url})
{
    return <div className='mx-auto min-w-[320px] max-w-[400px] h-[170px] rounded-md border-1 border-gray-100 shadow-md flex flex-col gap-y-3'>
        <Entete>React</Entete>
        <Titre>{nom}</Titre>
        <div className='flex justify-between p-2'>
            <Categorie>{categorie}</Categorie>
            <div className='flex gap-2'>
                <Badge image={Book} lien={url}></Badge>
                <Badge image={Plus} ></Badge>
            </div>
        </div>
    </div>
}
export default Card;
 
function Badge({image:Component,lien})
{
    return (
    <Link  className=" rounded-md px-3 bg-gray-200  hover:bg-gray-300 p-2 focus:ring-2 ring-indigo-700 " 
    href={lien || '#'}  passHref>
        <Component size={20}></Component>
    
    </Link>);
     
}
function Categorie({children})
{
    return (
        <small className='text-sm font-light text-gray-400 p-2 flex items-center text-center'>{children}</small>
    );
}
function Entete({children})
{
    return(
        <header className=' flex justify-start gap-2 p-2'>
            <ReactSvg taille="30px"/>
            <h3 className='text-xl font-bold'>{children}</h3>
        </header>
    );
}

function Titre({children})
{
    return (
        <div className='flex items-center justify-center text-xl font-bold my-2'>
            {children}
        </div>
    );
}