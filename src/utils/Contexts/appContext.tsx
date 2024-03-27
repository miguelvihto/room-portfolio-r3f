import type { Dispatch, SetStateAction, MutableRefObject } from 'react'
import { createContext } from 'react'


export interface AppContextProps {
    sectionIdx: number,
    setSectionIdx: Dispatch<SetStateAction<number>>,
    fullOrbitControl: boolean,
    setFullOrbitControl: Dispatch<SetStateAction<boolean>>,
    lerping: boolean,
    setLerping: Dispatch<SetStateAction<boolean>>,
    controlsRef: MutableRefObject<null>,
    onMobile: boolean,
    setOnMobile: Dispatch<SetStateAction<boolean>>,
    fullHud: boolean,
    setFullHud: Dispatch<SetStateAction<boolean>>,
  }
  
  export const appContext = createContext<AppContextProps>({
    sectionIdx: 0,
    setSectionIdx: function (value: SetStateAction<number>): void {
      throw new Error('Function not implemented.')
    },
    fullOrbitControl: false,
    setFullOrbitControl: function (value: SetStateAction<boolean>): void {
      throw new Error('Function not implemented.')
    },
    lerping: false,
    setLerping: function (value: SetStateAction<boolean>): void {
      throw new Error('Function not implemented.')
    },
    controlsRef: null as unknown as MutableRefObject<null>,
    onMobile: false,
    setOnMobile: function (value: SetStateAction<boolean>): void {
      throw new Error('Function not implemented.')
    },
    fullHud: false,
    setFullHud: function (value: SetStateAction<boolean>): void {
      throw new Error('Function not implemented.')
    }
  })