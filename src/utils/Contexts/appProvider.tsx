import { StrictMode, useRef, useState } from "react"
import { appContext } from "./appContext"

export default function AppProvider({ children } : {children: React.ReactNode}) {
    const [sectionIdx, setSectionIdx ] = useState(0)
    const [fullOrbitControl, setFullOrbitControl ] = useState(false)
    const [lerping, setLerping] = useState(false)
    const [onMobile, setOnMobile] = useState(false)
    
    const [fullHud, setFullHud] = useState(false)

    const controlsRef = useRef(null)



    return (
        <StrictMode>
            <appContext.Provider value={{sectionIdx, setSectionIdx, fullOrbitControl, setFullOrbitControl, lerping, setLerping, controlsRef, onMobile, setOnMobile, fullHud, setFullHud}}>
                {children}
            </appContext.Provider>
        </StrictMode>
    )
}