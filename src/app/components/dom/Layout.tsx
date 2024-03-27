'use client'

import {  useRef } from 'react'
import dynamic from 'next/dynamic'
import AppProvider from '@/utils/Contexts/appProvider'
const Scene = dynamic(async () => await import('@/app/components/canvas/Scene'), {ssr: false})

const Layout = ({ children } : {children: React.ReactNode}) => {
    const ref = useRef(null)

    return (
        <AppProvider>
            <div
                ref={ref}
                style={{
                    position: 'relative',
                    width: ' 100%',
                    height: '100%',
                    overflow: 'hidden',
                    touchAction: 'auto',
                    
                }}
            >
                <Scene 
                    style={{
                        position: 'fixed',
                        top: '0',
                        left: '0',
                        width: '100vw',
                        height: '100vh',
                        pointerEvents: 'none',
                    }}
                    eventPrefix='client'
                    eventSource={ref}
                    
                />
                {children}
            </div>
        </AppProvider>
    )
}

export { Layout }