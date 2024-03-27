import { PixelArrowIcon } from '@/app/components/jsxSvgIcons/Icons'
import { appContext } from '@/utils/Contexts/appContext'
import { useContext } from 'react'
import instructions from '@/jsons/instructions.json'

export const HudMenu = () => {

    const { setSectionIdx, setLerping, setFullHud } = useContext(appContext)

    return (
        <div className={'flex flex-col ml-5 pb-8 pr-6 transition-all'}>
            <p>{instructions[1].text[0]}</p>
            <ul>
                <li className='mt-5 font-black flex flex-row cursor-pointer'>
                    <PixelArrowIcon/>
                    {instructions[1].text[1]}
                </li>
                <li 
                    onClick={() => {
                        setSectionIdx(5)
                        setLerping(true)
                        setFullHud(false)
                    }}
                    className='mt-5 font-black flex flex-row cursor-pointer'
                >
                    <PixelArrowIcon/>
                    {instructions[1].text[2]}
                </li>
            </ul>
        </div>
    )
}