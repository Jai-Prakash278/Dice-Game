import React from 'react'
import Button from './Button'
import Dice from '../assets/dices 1.png'

const Home = () => {
  return (
    <div className='flex items-center justify-center h-screen gap-6'>
      <div>
        <img src={Dice} alt="" />
      </div>
      <div className='flex flex-col items-end gap-4'>
        <h1 className='text-7xl font-bold text-poppins uppercase'>Dice Game</h1>
        <Button text="Play Now" to='/gamepage' />
      </div>
    </div>
  )
}

export default Home
