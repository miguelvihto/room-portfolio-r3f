'use client'

import Image from 'next/image'

import { motion } from 'framer-motion'
import SubHud from './SubHud'
import useHud from '@/utils/Animations/useHud'
import { useContext, useEffect, useRef } from 'react'
import { appContext } from '@/utils/Contexts/appContext'


export default function Hud () {

    const { fullHud, setFullHud } = useContext(appContext)

    const {  startUpAnim, scope, span,  } = useHud()

    const hudPositionRef = useRef(null)

 /*    const xPost = useMotionValue(hudPositionRef.current.offsetLeft)
    const yPost = useMotionValue(hudPositionRef.current.offsetTop)

    useEffect(() => {
        console.log(`Position X: ${xPost}, Position Y: ${yPost}`)
    },[hudPositionRef]) */

    useEffect(() => {
        startUpAnim()
    },[])

    return (
        <motion.div
            ref={scope}
            className={'fixed w-fit max-w-3xl max-h-fit flex flex-row top-0 left-0'} 
            style={{zIndex: 1000}}
        >
            <motion.button
                ref={hudPositionRef}
                whileTap={{ scale: 0.96 }}
                onClick={() => {setFullHud(!fullHud)}}
                style={{
                cursor: 'pointer',
                maxWidth: '180px',
                maxHeight: '180px',
                minWidth: '180px',
                minHeight: '180px',
                marginRight: '20px',
                padding: '0.6rem',
                background: 'rgba(255, 250, 239, 0.4)',
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                backdropFilter: 'blur(8.7px)',
                border: '2px solid #000',
                borderRadius: '16px',

                }}
            >
                <Image
                    src={'/pixelArtFace3.png'}
                    width={200}
                    height={150}
                    alt='pixel art of the portfolio author'
                />
                {/* YOOO */}
                {span &&
                    <span style={{
                        position: 'absolute',
                        left: '90%',
                        top: '-20%',
                        padding: '10px',
                        fontSize: '5rem',
                        background: 'rgba(255, 250, 239, 0.7)',
                        borderRadius: '16px',
                        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                        backdropFilter: 'blur(8.7px)',
                        border: '2px solid #000000',
                        
                    }}>
                        <span style={{
                        position: 'absolute',
                        width: '0',
                        height: '0',
                        bottom: '-10px',
                        left: '-10px',
                        transform: 'rotate(45deg)',
                        borderLeft: '10px solid transparent',
                        borderRight: '10px solid transparent',
                        borderTop: '20px solid #000',
                        }}>
                        </span> YOOOO!!!!
                    </span>
                }
            </motion.button>
            <SubHud/>         
        </motion.div>
  )
}
