import { Html } from '@react-three/drei'
import React from 'react'
import { SendIcon } from '@/app/components/jsxSvgIcons/Icons'

function Chat({ chatOn }: { chatOn: boolean }) {

    const [message, setMessage] = React.useState('') 

    const chatHistory: string[] = []

    function handleSendMessage() {
        console.log(message)
        sessionStorage.setItem('chatHistory', JSON.stringify([...chatHistory, message]))

        setMessage('')
    }
    
    return (
        <Html
            center
            transform
            distanceFactor={0.08}
            rotation={[-Math.PI / 2, 0, - Math.PI / 2]}
            position={[0, 0.006, 0]}
        >
            <div style={{
                background: '#3D2A7B',
                width: '380px',
                height: '844px',
                borderRadius: '15px',
                position: 'relative',
                display: `${chatOn ? 'flex ': 'none'}`,
                padding: '1.75rem',
                flexDirection: 'column',
                justifyContent: 'space-between'
            }}>
                <div style={{
                    display: 'flex',
                    width: '100%',
                    height: '90%',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    gap: '1rem'
                }}>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <img src="https://github.com/miguelVihto.png" alt="Profile Picture" style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%'
                        }} />
                        <div style={{
                            background: '#EFEFEF',
                            borderRadius: '20px',
                            padding: '0.5rem 1rem',
                            color: '#000',
                            maxWidth: '70%'
                        }}>
                            <p style={{ margin: '0' }}>Hey! How are you?</p>
                        </div>
                    </div>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row-reverse',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <img src="profile-picture.jpg" alt="Profile Picture" style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%'
                        }} />
                        <div style={{
                            background: '#EFEFEF',
                            borderRadius: '20px',
                            padding: '0.5rem 1rem',
                            color: '#000',
                            maxWidth: '70%'
                        }}>
                            <p style={{ margin: '0' }}>I'm good! How about you?</p>
                        </div>
                    </div>
                </div>
                <div style={{
                    display: 'flex',
                    flexDirection: 'row',
                    width: '100%',
                    height: 'fit-content',
                    justifyContent: 'space-between'
                }}>
                    <input 
                        type="text" 
                        placeholder='Escribe tu mensaje...'
                        value={message}
                        onChange={(e) => { setMessage(e.target.value) }} 
                        style={{
                            borderRadius: '30px',
                            border: '2px solid #E6931B',
                            background: 'rgba(255, 255, 255, 0.1)',
                            padding: '10px 25px',
                            color: '#E6931B'
                        }} 
                    />
                    <button style={{ color: '#E6931B' }} onPointerDown={() => { handleSendMessage() }}>
                        <SendIcon />
                    </button>
                </div>
            </div>
        </Html>
    )
}

export default React.memo(Chat)
