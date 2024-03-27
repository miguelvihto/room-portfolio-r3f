import instructions from '@/jsons/instructions.json'
import { useCallback, useContext, useEffect, useState } from "react";
import { useAnimate} from 'framer-motion';
import { appContext } from '../Contexts/appContext';

export default function useHud() {

    const [span, setSpan] = useState(true)

    const { sectionIdx, fullHud, setFullHud } = useContext(appContext)

    const [ scope, animate ] = useAnimate()

    const x = instructions[sectionIdx].hudPosition.x
    const y = instructions[sectionIdx].hudPosition.y

    useEffect(() => {
        if (sectionIdx > 0) {
            animHudPosition()
        }
    },[sectionIdx])


    const startUpAnim = () => {
        animate(scope.current, 
            {
                transform: ['translate(45vw, -10vh)', 'translate(45vw, 100vh)' ,'translate(45vw, 10vh)', 'translate(45vw, 45vh)', 'translate(45vw, 15vh)',  'translate(45vw, 25vh)', 'translate(25vw, 25vh)']
            },
            {
                duration: 3.5
            }
        ).then(() => { 
                setSpan(false)
                setFullHud(true)
                }
            )
    }


    
    const animHudPosition = useCallback(() => {
            animate(scope.current, 
                {
                    transform: [ null, `translate(${x}vw,${y}vh)`]
                },
                {
                    duration: 2, type: 'spring'
                }
            )
    }, [x, y])

    return { startUpAnim, scope, span, fullHud, setFullHud }
}
