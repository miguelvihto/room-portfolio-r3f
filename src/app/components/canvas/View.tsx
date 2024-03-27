'use client'

import { forwardRef, useImperativeHandle, useRef, useContext, type MutableRefObject } from "react"

import { OrbitControls, View as ViewImpl } from "@react-three/drei"
import { Three } from "@/app/helpers/components/Three"
import { appContext } from "@/utils/Contexts/appContext"
 
import instructions from '@/jsons/instructions.json'

const View = forwardRef(({ children, orbit, ...props } : {children: React.ReactNode, orbit: any }, ref) => {

    const { sectionIdx, controlsRef } = useContext(appContext)

    const localRef: MutableRefObject<HTMLElement | null>  = useRef<HTMLElement | null>(null)

    useImperativeHandle(ref, () => localRef.current)

    


    return (
        <>
            <div ref={localRef} {...props}/>
            <Three>
                <ViewImpl track={localRef} >
                    {children}
                    {(Boolean(orbit)) && <OrbitControls 
                        ref={controlsRef} 
                        maxPolarAngle={instructions[sectionIdx].orbitControls?.maxPolarAngle} 
                        minAzimuthAngle={instructions[sectionIdx].orbitControls?.minAzimuthAngle} 
                        maxAzimuthAngle={instructions[sectionIdx].orbitControls?.maxAzimuthAngle} 
                        minDistance={instructions[sectionIdx].orbitControls?.minDistance} 
                        maxDistance={instructions[sectionIdx].orbitControls?.maxDistance}
                        target={[0, 0, 0]}
                        />
                    }
                </ViewImpl>
            </Three>
        </>
    )
})
View.displayName = 'View'

export { View }

