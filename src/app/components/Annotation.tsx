'use client'

import { appContext } from "@/utils/Contexts/appContext"
import { Text3D, useMatcapTexture } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useState, useContext, useEffect, useRef, useCallback } from "react"

import annotations from '@/jsons/annotations.json'

export function Annotation({index}: {index: number})  {

    const [onHover, setOnHover] = useState(false)
    const [isInteractable, setIsInteractable] = useState(false)


    const { sectionIdx ,setSectionIdx, setLerping } = useContext(appContext)

    const [ matcapTexture ] = useMatcapTexture('ED7F04_FCD60E_7E2D04_B73E04', 256)

    const onAnnotationClick = useCallback((idx: number) => {
        setOnHover(false);
        setSectionIdx(idx + 3);
        setLerping(true);
    }, [setOnHover, setSectionIdx, setLerping]);
    
    const handlePointerOver = useCallback(() => {
        setOnHover(true);
    }, [setOnHover]);
    
    const handlePointerOut = useCallback(() => {
        setOnHover(false);
    }, [setOnHover]);

    const threeText = useRef(null)

    const animateFrame = useCallback(({ clock }: {clock: any}) => {
        const time = clock.getElapsedTime();
        if (onHover && threeText.current !== null) {
            threeText.current.position.y = Math.sin(time * 2) * 0.02 + annotations[index].textPosition.y;
        }
    }, [onHover, annotations, index]);
    
    useFrame(animateFrame);


    useEffect(() => {
        document.body.style.cursor = onHover ? 'pointer' : 'auto'
    },[onHover])

    useEffect(() => {
        setIsInteractable(sectionIdx === 1);
    }, [sectionIdx])


    return (
        <>
            <mesh
                    onClick={() => { if (isInteractable) onAnnotationClick(index) }}
                    onPointerOver={() => { if (isInteractable) handlePointerOver() }}
                    onPointerOut={() => { if (isInteractable) handlePointerOut() }}
                    position={[annotations[index].boxPosition.x, annotations[index].boxPosition.y, annotations[index].boxPosition.z]}
                    scale={[annotations[index].boxScale.x, annotations[index].boxScale.y, annotations[index].boxScale.z]}
                    rotation={[annotations[index].boxRotation.x, annotations[index].boxRotation.y, annotations[index].boxRotation.z]}
                    visible={false}
                >
                    <boxGeometry />
            </mesh>
            <Text3D
                ref={threeText}
                font={'./fonts/m5x7_Medium.json'}
                position={[annotations[index].textPosition.x, annotations[index].textPosition.y, annotations[index].textPosition.z]}
                rotation={[annotations[index].textRotation.x, annotations[index].textRotation.y, annotations[index].textRotation.z]}
                size={ annotations[index].textSize }
                height={ 0.01 }
                curveSegments={ 8 }
                bevelEnabled
                bevelThickness={ 0.01 }
                bevelSize={ 0.003 }
                bevelOffset={ 0 }
                bevelSegments={ 3 }
                visible={onHover}
            >
                {annotations[index].text}
                <meshMatcapMaterial matcap={matcapTexture} />
            </Text3D>
        </>
    )
}


