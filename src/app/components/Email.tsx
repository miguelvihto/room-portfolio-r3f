import { appContext } from '@/utils/Contexts/appContext';
import { useContext, useEffect, useState } from 'react';
import Image from 'next/image'; 
import { POST } from '../api/send/route';

export default function Email() {

    const [showMail, setShowMail] = useState(false)

    const { sectionIdx } = useContext(appContext);

    useEffect(() => {

        if (sectionIdx === 5) {
            setShowMail(true)
        } else {
            setShowMail(false)
        }
    }, [sectionIdx])

    const sendEmail = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        event.preventDefault()
        
        POST()
    }

    return (
        <div 
            style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                display: `${showMail ? 'block' : 'none'}`,
                width: '60vw',
                height: '60vh',

                borderRadius: '10px',

                borderStyle: 'solid',
                borderImageSource: 'url("./pixelborder.png")',
                borderImageRepeat: 'stretch',
                borderImageSlice: '35 35 35 35',
                borderImageWidth: '20px',
                borderImageOutset: '0px',
                borderWidth: '15px',
                padding: '1rem 2rem 3rem 2rem',

                /* internal border */
                boxSizing: 'border-box',
                MozBoxSizing: 'border-box',
                WebkitBoxSizing: 'border-box',

                boxShadow: '4px 4px 8px rgba(0, 0, 0, 0.6)',
                backgroundColor: 'rgba(25, 34, 56, 1)',
                backdropFilter: 'blur(8.7px)',
            }}
        >
            <div className='flex flex-row'>
                <label htmlFor="" style={{color: 'rgb(218, 168, 7)'}}>Your email:</label>
                <input type="text" placeholder='example@gmail.com' style={{marginLeft: '1rem', background: 'none', outline: 'transparent'}} />
            </div>
            <div className='flex flex-row'>
                <label htmlFor="" style={{color: 'rgb(218, 168, 7)'}}>Subject:</label>
                <input type="text" placeholder='Whatever you want....' style={{marginLeft: '1rem', background: 'none', outline: 'transparent'}}/>
            </div>
            <div className='flex flex-row' style={{marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgb(177, 177, 177)'}}>
                <textarea placeholder='Your message here....' style={{background: 'none', width: '100%', height: '19rem', resize: 'none', outline: 'transparent'}}/>
            </div>
            <button
                className='sendBttn'
                type='submit'
  
            >
                <Image style={{gridArea: 'center'}} src={'/pixelBtSend.png'} width={164} height={98} layout='responsive' alt='pixel art button for send the email'/>
                <p style={{gridArea: 'center', fontSize: '2rem'}}>SEND</p>
            </button>
        </div>
    )
}
