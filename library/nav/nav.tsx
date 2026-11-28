
'use client';

import { useRouter, usePathname } from "next/navigation";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuthContext } from '../auth/context';
import { SiTask } from "react-icons/si";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";


type NavItem = {
    label: string;
    href: string;
};


const navItems: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Tasks', href: '/jobs' }
];



export function AppLogo() {
    return (
        <div className="flex items-center gap-2">
            
            <Link href="/" className="text-xl font-bold flex items-center gap-2 text-(--color3)">
                <SiTask className="text-(--color3)" size={24} />
                MicroMaker
            </Link>
        </div>
    );
}



export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { myProfile } = useAuthContext();
    const router = useRouter();
    const pathName = usePathname()
    const [path, setPath] = useState( '/' )

    useEffect(() => {

        if(pathName.includes('dashboard')) setPath('/dashboard');
        else if( pathName.includes('jobs') ) setPath( '/jobs' )
        else if( !pathName.includes( 'profile' ) && !pathName.includes( 'register' ) && !pathName.includes( 'api' )  ) setPath('/');
        else setPath('')

    }, [pathName])

    return (
        <nav className="w-full border-b fixed top-0 left-0 right-0 bg-(--color1) z-50">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                {/* Logo */}

                <button className="md:hidden" onClick={() => setIsOpen( prev => !prev ) } >
                    { isOpen ? <FaChevronUp size={16} /> : <FaChevronDown size={16} /> }
                </button>

                <AppLogo />

                

                {/* Desktop Menu */}
                <div className="hidden space-x-6 md:flex">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${ path === item.href ? 'text-(--color3) font-bold' : '' }  hover:opacity-70 transition`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                {myProfile ? (
                    <div title={ `${ myProfile.name }` } className="cursor-pointer  h-8 w-8 rounded-full right-4 top-4 flex items-center space-x-2 bg-cover bg-top" style={{ backgroundImage: `url(${myProfile.image})` }} onClick={() => router.push('/profile')} >
                        
                    </div>
                ) :
                    (<div className="right-4 top-4">
                        <div onClick={ () => router.push("/register") }  className="button-4 cursor-pointer">
                            Register
                        </div>
                    </div>)
                }
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden flex-col flex gap-2 border-t px-4 py-3 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={`${ path === item.href ? 'text-(--color3) font-bold' : '' }  hover:opacity-70 transition`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}

        </nav>
    );
}
