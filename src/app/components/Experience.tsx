'use client'

import { useGLTF, useTexture } from '@react-three/drei'
import { useEffect, useState } from 'react'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MobileModel } from './smartPhone/MobileModel'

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

export function Experience () {

    const meshOne = useGLTF('./model/meshOne.glb') as GLTFResult
    const textureOne = useTexture('./model/meshOne.webp')

    const meshTwo = useGLTF('./model/meshTwo.glb') as GLTFResult
    const textureTwo = useTexture('./model/meshTwo.webp')

    const meshThree = useGLTF('./model/meshThree.glb') as GLTFResult
    const textureThree = useTexture('./model/meshThree.webp')

    const meshFourth = useGLTF('./model/meshFourth.glb') as GLTFResult
    const textureFourth = useTexture('./model/meshFourth.webp')

    const meshFith = useGLTF('./model/meshFith.glb') as GLTFResult
    const textureFith = useTexture('./model/meshFith.webp')

    const meshSix = useGLTF('./model/meshSix.glb') as GLTFResult
    const textureSix = useTexture('./model/meshSix.webp')


  
  return (
        <>
            <group dispose={null}>
                {/* walls/floor */}
                <mesh
                    receiveShadow
                    castShadow
                    geometry={meshOne.nodes.meshOne.geometry}
                    position={[0.066, (0.028 - 0.5), -0.617]}
                    scale={0.393}
                >
                    <meshBasicMaterial map={textureOne} map-flipY={false} />
                </mesh>
                {/* windows/closet */}
                <mesh
                    castShadow
                    receiveShadow
                    geometry={meshTwo.nodes.meshTwo.geometry}
                    position={[0.881, (1.101 - 0.5), -1.186]}
                    scale={0.393}
                >
                    <meshBasicMaterial map={textureTwo} map-flipY={false} />
                </mesh>
                {/* mostly desktop things */}
                <mesh
                    castShadow
                    receiveShadow
                    geometry={meshThree.nodes.meshTree.geometry}
                    position={[-0.942, (0.419 - 0.5), 0.23]}
                    rotation={[0, 0, -0.058]}
                    scale={0.393}
                >
                    <meshBasicMaterial map={textureThree} map-flipY={false} />
                </mesh>
                {/* some plants/pales/server */}
                <mesh
                    castShadow
                    receiveShadow
                    geometry={meshFourth.nodes.meshFourth.geometry}
                    position={[0.138, (0.798 - 0.5), -0.919]}
                    rotation={[Math.PI, 0, Math.PI / 2]}
                    scale={0.393}
                >
                    <meshBasicMaterial map={textureFourth} map-flipY={false} />
                </mesh>
                {/* some books/pales/dashboard  */}
                <mesh
                    castShadow
                    receiveShadow
                    geometry={meshFith.nodes.meshFith.geometry}
                    position={[-0.052, (0.573 - 0.5), -0.997]}
                    scale={0.393}
                >
                    <meshBasicMaterial map={textureFith} map-flipY={false} />
                </mesh>
                {/* some books */}
                <mesh
                    castShadow
                    receiveShadow
                    geometry={meshSix.nodes.meshSix.geometry}
                    position={[0.098, (0.718 - 0.5), -0.934]}
                    rotation={[-Math.PI / 2, 0, -Math.PI / 2]}
                    scale={0.393}
                >
                    <meshBasicMaterial map={textureSix} map-flipY={false} />
                </mesh>
            </group>
            <MobileModel/>
        </>
  )
}

useGLTF.preload('./model/meshOne.glb')
useGLTF.preload('./model/meshTwo.glb')
useGLTF.preload('./model/meshThree.glb')
useGLTF.preload('./model/meshFourth.glb')
useGLTF.preload('./model/meshFith.glb')
useGLTF.preload('./model/meshSix.glb')

