import { appContext } from "@/utils/Contexts/appContext"
import { type Dispatch, type SetStateAction, useContext } from "react"
import instructions from '@/jsons/instructions.json'

import { LeftArrowIcon, RightArrowIcon, GOIcon, BackRoom } from "../jsxSvgIcons/Icons"


export const SectionInfo = ({actualLineIdx, setActualLineIdx}: {actualLineIdx: number, setActualLineIdx: Dispatch<SetStateAction<number>>}) => {

    const { sectionIdx, setSectionIdx, setFullHud, setLerping } = useContext(appContext)

    return (
            <section className='flex flex-col justify-between min-h-full' >
                <p className='mb-5'>{instructions[sectionIdx].text[actualLineIdx]}</p>
                <div className='flex flex-row items-center justify-between'>
                    {sectionIdx > 1 && 
                        <button 
                            className="block w-fit flex flex-row items-center justify-center"
                            onClick={() => {
                                setFullHud(false)
                                setSectionIdx(1)
                                setActualLineIdx(0)
                                setLerping(true)
                            }}
                        >
                            <BackRoom/>
                            <span className='text-xl ml-1.5'>Back to room</span>
                        </button>
                    }
                    {actualLineIdx > 0 && 
                        <button
                            className='w-fit h-fit'
                            onClick={() => { setActualLineIdx(prevState => prevState - 1) }}
                        >
                            <LeftArrowIcon/>
                        </button>
                    }
                    {instructions[sectionIdx].text.length > 1 && actualLineIdx < instructions[sectionIdx].text.length - 1 &&
                        <button
                            className='w-fi h-fit'
                            onClick={() => { setActualLineIdx(prevState => prevState + 1) }}
                            >
                            <RightArrowIcon/>
                        </button>
                    }
                    {instructions[0].text.length - 1 === actualLineIdx &&
                        <button 
                            className="block w-fit flex flex-row items-center justify-center"
                            onClick={() => {
                                setFullHud(false)
                                setSectionIdx(1)
                                setActualLineIdx(0)
                            }}
                        >
                            <span className='text-4xl'>GO!</span>
                            <GOIcon/>
                        </button>
                    }
                </div>
            </section>
    )
}
