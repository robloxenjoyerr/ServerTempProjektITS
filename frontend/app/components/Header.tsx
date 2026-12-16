import { HomeIcon, Rotate3D } from "lucide-react";
import { DynamicIcon, type IconName } from 'lucide-react/dynamic';
import Link from "next/link";
import Home from "../page";

const HeaderLinks: { id: number; text: string; icon: IconName; href: string }[]
 = [
    {
        id: 1,
        text: "Home",
        icon: "house",
        href: "/"
    },
    {
        id: 2,
        text: "3D View",
        icon: "rotate-3d",
        href: "/3d-view"
    },

]

export default function Header() {
    return (
        <header className="flex gap-2 items-center justify-center w-full p-2 h-16 bg-white self-start">
            {
                HeaderLinks.map((link) => (
                    
                    <Link key={link.id} href={link.href} className="flex items-center p-2 gap-2 h-full w-fit rounded-md bg-gray-200 hover:bg-gray-300 text-black">
                        <DynamicIcon name={link.icon} className="w-4 h-4" />
                        <button className="">{link.text}</button>
                    </Link>

                ))
            }
        </header>
    )
}