'use client'

import {SessionProvider} from 'next-auth/react'
import { JSX } from 'react/jsx-dev-runtime'
import { ReactNode } from 'react'

interface IProp {
    children: ReactNode
}

export default function AuthProvider({children }:IProp){

    return(
        <SessionProvider>
            {children}
        </SessionProvider>
    )
}