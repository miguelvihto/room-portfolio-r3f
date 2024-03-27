'use client'

import { appContext } from '@/utils/Contexts/appContext'
import { Html, useGLTF, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Euler, Vector3 } from 'three'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'
import Chat from './Chat'

type GLTFResult = GLTF & {
    nodes: {
        meshOne: any
        meshTwo: any
        meshTree: any
        meshFourth: any
        meshFith: any
        meshSix: any
        Pyramid: THREE.Mesh
    }
}

export function MobileModel () {
    
    const [chatOn, setChatOn] = useState(false)

    const { onMobile } = useContext(appContext)

    
    const smartPhone = useGLTF('./model/smartPhoneBaked.glb') as GLTFResult
    const texturePhone = useTexture('./model/smartPhoneBaked.webp')
    
    const mobileRef = useRef(null)

    const initialPosition = new Vector3(-0.987,( 0.412 - 0.5), 0.384)
    const initialScale = new Vector3(0.393, 0.393, 0.393) 
    const initialRotation = new  Euler(0, -0.453, 0)
    const targetPosition = new Vector3(1.5, 1.5, 1.5)
    const targetScale = new Vector3(3.4, 3.4, 3.4)
    const targetRotation = new Euler(0, Math.PI / 1.5, Math.PI / 3 )
    
    const mobileMeshProps = {
        position: useRef(initialPosition.clone()),
        velocity: useRef(new Vector3(0, 0, 0)),
        scale: useRef(initialScale.clone()),
        rotation: useRef(initialRotation.clone()),
        maxSpeed:0.02,
        target: targetPosition
    }

    const updateMesh = useCallback(() => {        
        if (mobileMeshProps.position.current.distanceTo(mobileMeshProps.target) > 0.01) {
            const desired = mobileMeshProps.target.clone().sub(mobileMeshProps.position.current)
            desired.normalize().multiplyScalar(mobileMeshProps.maxSpeed)
            const steer = desired.sub(mobileMeshProps.velocity.current)
            mobileMeshProps.velocity.current.add(steer)
            mobileMeshProps.position.current.add(mobileMeshProps.velocity.current)
            mobileRef.current?.position.copy(mobileMeshProps.position.current)
    
            if (mobileMeshProps.scale.current.length() < targetScale.length()) {
                mobileMeshProps.scale.current.multiplyScalar(1.02)
                mobileRef.current?.scale.copy(mobileMeshProps.scale.current)
            }

            if (mobileRef.current?.rotation.y < targetRotation.y) {
                mobileRef.current.rotation.y += 0.02
                mobileRef.current.rotation.z += 0.01
            }
        }
    }, [mobileMeshProps])

    useFrame(() => {
        if (onMobile) {
            updateMesh()
            setChatOn(true)
        } else {
            setChatOn(false)
            mobileMeshProps.position.current.copy(initialPosition)
            mobileMeshProps.scale.current.copy(initialScale)
            mobileMeshProps.rotation.current.copy(initialRotation)
            mobileRef.current?.position.copy(initialPosition)
            mobileRef.current?.scale.copy(initialScale)
            mobileRef.current?.rotation.copy(initialRotation)
        }
    })


    return (
        <>
            <mesh
                ref={mobileRef}
                castShadow
                receiveShadow
                geometry={smartPhone.nodes.smartPhoneBaked.geometry}
                position={[-0.987, 0.412, 0.384]}
                rotation={[0, -0.453, 0]}
                scale={0.393}
            >
                <meshBasicMaterial map={texturePhone} map-flipY={false} />
                <Chat chatOn={chatOn}/>
            </mesh>
        </>
    )
}

useGLTF.preload('./model/smartPhoneBaked.glb')