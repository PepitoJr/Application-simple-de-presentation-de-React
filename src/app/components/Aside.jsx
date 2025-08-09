"use client"
import Link from 'next/link';

function Aside()
{
    return (
        <div className="inline-flex flex-row flex-wrap gap-2 p-1.5 lg:flex-col m-2">
            <BtnAside lien={'tous'}>Tous</BtnAside>
            <BtnAside lien={'composants'}>Composants</BtnAside>
            <BtnAside lien={'hooks'}>Crochets</BtnAside>
            <BtnAside lien={"gestionnaire d'État"}>Gestionnaire d'etat</BtnAside>
            <BtnAside lien={'serveur'}>Serveur</BtnAside>
            <BtnAside lien={'patterns'}>Motifs</BtnAside>
        </div>
    );
}
export default Aside;
function BtnAside({children,lien})
{
    return (
        <Link href={`/?filter=${lien}`} className="btn whitespace-nowrap hover:bg-gray-200 rounded-md text-start text-lg my-2 p-2 inline">{children}</Link>
    );
}