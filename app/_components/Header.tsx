"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from "@/components/ui/button";
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
import { useTrip } from '@/context/TripContext'

const menuOptions = [
    {
        name: 'Home',
        path: '/'
    },
    {
        name: 'Flights',
        path: '/flights'
    },
    {
        name: 'Pricing',
        path: '/pricing'
    }
]

function Header() {
    const { user, isLoaded } = useUser();
    const { activeTrip } = useTrip();
    const pathname = usePathname();

    const isHome = pathname === '/';

    const getPricingHref = () => {
        if (activeTrip?.destination && activeTrip.destination.trim()) {
            const params = new URLSearchParams();
            params.set('destination', activeTrip.destination.trim());
            if (activeTrip.duration) params.set('days', String(activeTrip.duration));
            if (activeTrip.budget) params.set('budget', String(activeTrip.budget));
            return `/pricing?${params.toString()}`;
        }
        return '/pricing';
    };

    const getFlightsHref = () => {
        const params = new URLSearchParams();
        if (activeTrip?.source && activeTrip.source.trim()) {
            params.set('source', activeTrip.source.trim());
        }
        if (activeTrip?.destination && activeTrip.destination.trim()) {
            params.set('destination', activeTrip.destination.trim());
        }
        if (activeTrip?.startDate && activeTrip.startDate.trim()) {
            params.set('date', activeTrip.startDate.trim());
        }
        const query = params.toString();
        return query ? `/flights?${query}` : '/flights';
    };

    return (
        <div className='flex justify-between items-center p-4 border-b bg-background/80 backdrop-blur-md sticky top-0 z-50'>
            <Link href="/" className='flex gap-2 items-center cursor-pointer'>
                <Image src='/logo.svg' alt='logo' width={30} height={30} />
                <h2 className='font-bold text-2xl'>AI Trip Planner</h2>
            </Link>
            <div className='flex gap-8 items-center'>
                {menuOptions.map((menu, index) => {
                    const href = menu.name === 'Pricing' ? getPricingHref() : menu.name === 'Flights' ? getFlightsHref() : menu.path;
                    return (
                        <Link href={href} key={index}>
                            <h2 className='text-sm md:text-base hover:scale-105 transition-all hover:text-primary'>{menu.name}</h2>
                        </Link>
                    );
                })}
            </div>
            <div className='flex items-center gap-3'>
                {isHome ? (
                    // On Home page: Show "Get started"
                    isLoaded && !user ? (
                        <SignInButton mode='modal'>
                            <Button>Get started</Button>
                        </SignInButton>
                    ) : (
                        <Link href='/create-new-trip'>
                            <Button>Get started</Button>
                        </Link>
                    )
                ) : (
                    // On Next/Application pages: Show "My Trips"
                    <Link href='/my-trips'>
                        <Button variant={pathname === '/my-trips' ? 'default' : 'outline'}>
                            My Trips
                        </Button>
                    </Link>
                )}
                {user && <UserButton />}
            </div>
        </div>
    )
}

export default Header
