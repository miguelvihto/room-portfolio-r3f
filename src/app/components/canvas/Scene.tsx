'use client'

import { Preload, type OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { r3f } from '@/app/helpers/global'

import instructions from '@/jsons/instructions.json'
import React, { type MutableRefObject, useContext, useCallback } from 'react'
import { appContext } from '@/utils/Contexts/appContext'
import { Vector3 } from 'three'
import { useSpring } from '@react-spring/three'



export default function Scene({ ...props }) {

    const { lerping, setLerping, sectionIdx, controlsRef } = useContext(appContext)




    const CameraAnimation = React.memo(({ lerping, camPosition, camTarget, controlsRef } : {lerping: boolean, camPosition: Vector3, camTarget: Vector3, controlsRef: MutableRefObject<null | typeof OrbitControls>}) => {
        const { pos } = useSpring({
            pos: camPosition,
            config: { mass: 0.7, tension: 170, friction: 30 },
            immediate: !lerping
        })

        const animateFrame = useCallback(({ camera }: any, delta: number) => {
            if (lerping) {
                camera.position.lerp(pos.get(), 0.01);
                controlsRef.current?.target.lerp(camTarget, 0.01);
    
                const distance = camera.position.distanceTo(camPosition);
    
                if (distance < 0.05) {
                    setLerping(false);
                }
            }
        }, [lerping, pos, camTarget, controlsRef, setLerping]);
    
        useFrame(animateFrame);

        CameraAnimation.displayName = 'CameraAnimation';

        return null
    })
 
    // Everthing definre in here will presist between route changes, only children are swapped
    return (
        <Canvas {...props} camera={{fov: 45, near: 0.1, far: 100, position: [3, 3, 3]}} dpr={[1, 2]} 
   /*          onPointerDown={() => {
                setLerping(false)
            }} 
            onWheel={() => {
                setLerping(false)
            }} */
            >
            <r3f.Out />
            <Preload all />
            <CameraAnimation 
                lerping={lerping}
                camPosition={new Vector3(instructions[sectionIdx].cameraPosition.x, instructions[sectionIdx].cameraPosition.y, instructions[sectionIdx].cameraPosition.z)}
                controlsRef={controlsRef} 
                camTarget={new Vector3(instructions[sectionIdx].orbitControls?.target.x, instructions[sectionIdx].orbitControls?.target.y, instructions[sectionIdx].orbitControls?.target.z)}
            />
        </Canvas>
    )
}