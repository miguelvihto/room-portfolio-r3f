'use client'

import dynamic from 'next/dynamic'
import { Suspense, useContext } from 'react'
import { Perf } from 'r3f-perf'


import { appContext } from '@/utils/Contexts/appContext'
import Hud from './components/hud/Hud'

import annotations from '@/jsons/annotations.json'
import Email from './components/Email'

const Experience = dynamic(async () => await import('@/app/components/Experience').then((mod) => mod.Experience), {ssr:false})
const Annotation = dynamic(async () => await import('@/app/components/Annotation').then((mod) => mod.Annotation), {ssr:false})
const View = dynamic(async () => await import('@/app/components/canvas/View').then((mod) => mod.View), {ssr: false})


export default function Home () {

  const { sectionIdx, setLerping } = useContext(appContext)


  return (
      <div className="relative min-w-screen min-h-screen" onWheel={() => {setLerping(false)}} onPointerDown={() => {setLerping(false)}}>
        <div className='min-w-screen min-h-screen'>
          {sectionIdx > 0 && <View orbit className='relative w-screen h-screen' >
             <Suspense fallback={null}>
              <Perf position='top-left' />
              {annotations.map((annotation, key) => 
                <Annotation key={key} index={key} />                
              )}
              <Experience/>
            </Suspense>
          </View>
          }
        </div>
        <Hud/>
        <Email/>
      </div>
  )
}
