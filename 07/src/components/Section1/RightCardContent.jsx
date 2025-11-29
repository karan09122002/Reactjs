import React from 'react'
import { ArrowRight } from "lucide-react"
const RightCardContent = (props) => {
    return (

        <div className='absolute top-0 left-0 h-full w- p-8 flex flex-col justify-between '>
            <h1 className=' bg-white rounded-full h-14 w-14 flex justify-center items-center text-xl font-bold'>{props.id + 1}</h1>
            <div>
                <p className=' text-white text-lg leading-relaxed mb-14 '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur itaque voluptates ab dicta velit asperiores.</p>
                <div className='flex justify-between'>
                    <button style={{ backgroundColor: props.color }} className=' text-white font-semibold px-8 py-2 rounded-full'>{props.tag}</button>
                    <button className=' text-white font-semibold px-4 py-2 rounded-full'><i><ArrowRight /></i></button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
