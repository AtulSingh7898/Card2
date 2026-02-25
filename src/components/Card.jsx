import React from 'react'

const Card = (Props) => {
  return (
    <div className="border h-115  w-90 flex justify-between items-center shadow-gray-300 ml-2 rounded-xl gap-2 bg-white  ">
      <div className="flex flex-col gap-2 items-center p-10 ">
        <div className="h-10 w-10 ml-65 mt-0">
            <img src={Props.icon} alt="" />
        </div>
        <h1 className="text-2xl font-bold">{Props.title}</h1>
        <p className="text-xl">{Props.description}</p>
        <span className="text-gray-500 text-xl font-bold">{Props.time}</span>
        <div className=" w-full h-50 rounded mr-6 "> 
            <img 
            className="w-full rounded h-50"
            src={Props.image} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Card
