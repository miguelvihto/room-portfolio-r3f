import { animate, stagger } from "motion";

const hudNarrative = document.querySelector('hudNarrative')

export const hudTextExpand = () => {
    animate(hudNarrative, 
        { 
            transform: [
                null,
                'translateX(100%)'
            ]
        },
        { 
            duration: stagger(0.4)
        }
    )
}  

export const hudTextReduce = () => {
    animate(hudNarrative, 
        { 
            transform: [
                null,
                'translateX(0%)'
            ]
        },
        { 
            duration: stagger(0.4)
        }

    )
}