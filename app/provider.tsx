"use client";

import React, { useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import Header from "./_components/Header";
import { api } from '@/convex/_generated/api';
import { useMutation } from 'convex/react';
import { UserDetailContext } from '@/context/UserDetailContext';
import { TripProvider } from '@/context/TripContext';

function Provider({ children }: Readonly<{ children: React.ReactNode }>) {

  
  const CreateUser = useMutation(api.user.CreateNewUser)
  const [userDetail, setUserDetail] = React.useState<any>(null);
  const { user } = useUser();

  const CreateNewUser = async () => {
    if (user) {
      const result = await CreateUser({
        email: user?.primaryEmailAddress?.emailAddress ?? '',
        imageUrl: user?.imageUrl ?? '',
        name: user?.fullName ?? ''
      });
      setUserDetail(result);
    }
  }

  useEffect(() => {
    user && CreateNewUser();
  }, [user])

  return (
    <UserDetailContext.Provider value={{userDetail, setUserDetail}}>
      <TripProvider>
        <div>
          <Header />
          {children}
        </div>
      </TripProvider>
    </UserDetailContext.Provider>
  )
}

export default Provider

export const useUserDetail=()=>{
  return React.useContext(UserDetailContext);
}