'use client'

import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion'

import { SectionInfo } from './SectionInfo'
import { useContext, useEffect, useRef, useState } from 'react'
import { appContext } from '@/utils/Contexts/appContext'
import { HudMenu } from './HudMenu'
import { HudBackground } from '../jsxSvgIcons/Icons'


export default function SubHud() {

    const [actualLineIdx, setActualLineIdx] = useState(0)

    const { sectionIdx, fullHud } = useContext(appContext)

    const subHudRef = useRef(null)

    const y = useMotionValue(0) 
    const x = useMotionValue(0)

    const transform = useMotionTemplate`transform: translateY(${y}%)`

    //  This is for saving the idx of the previous line.
    useEffect(() => {
        if (!fullHud) {
            setActualLineIdx((prevState) => prevState)
        }
        y.set(-40)
    }, [fullHud])


    return (
        <AnimatePresence>

                <motion.div
                    ref={subHudRef}
                    key={'subHud'}
                    initial={{
                        clipPath: "inset(0% 99% 0% 1%)",
                        visibility: 'hidden',
                        display: 'none'
                    }}
                    animate={{
                        clipPath: fullHud ? "inset(-20% -20% -20% -20%)" : "inset(0% 99% 0% 1%)",
                        visibility: fullHud ? 'visible' : 'hidden',
                        display: fullHud ? 'block' : 'none'
                    }}
                    exit={{
                        clipPath: "inset(-20% 99% -20% 1%)",
                        visibility: 'hidden',
                        display: 'none'
                    }}
                    transition={{
                        duration: 0.7,
                    }}
                    style={{
                        transform,
                        display: 'block',
                        minWidth: '300px',
                        position: 'relative',

                        borderRadius: '10px',

                        borderStyle: 'solid',
                        borderImageSource: 'url("./pixelborder.png")',
                        borderImageRepeat: 'stretch',
                        borderImageSlice: '35 35 35 35',
                        borderImageWidth: '20px',
                        borderImageOutset: '0px',
                        borderWidth: '15px',
                        padding: '12px',

                        /* internal border */
                        boxSizing: 'border-box',
                        MozBoxSizing: 'border-box',
                        WebkitBoxSizing: 'border-box',

                        boxShadow: '4px 4px 8px rgba(0, 0, 0, 0.6)',
                        backgroundColor: 'rgba(25, 34, 56, 1)',
                        backdropFilter: 'blur(8.7px)',
                    }}
                >
                    <span className='hudName'>
                        <span className='hudNameBorder'/>   
                        <p>Mr. Portfolio Author</p>
                    </span>
                    {sectionIdx === 1 ? <HudMenu/> : <SectionInfo actualLineIdx={actualLineIdx} setActualLineIdx={setActualLineIdx}/>}
                </motion.div>
                
            </AnimatePresence>   
    )
}