import React from 'react'

const TotalScore = ({score, setScore}) => {
  return (
    <div className='flex flex-col items-center gap-1'>
      <h1 className='text-7xl font-bold'>{score}</h1>
      <p className='font-medium text-xl'>Total Score</p>
    </div>
  )
}

export default TotalScore
