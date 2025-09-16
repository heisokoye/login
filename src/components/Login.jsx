import React, { useState } from 'react'
import Signin from '../pages/signin'
import Signup from '../pages/signup'


const Login = () => {
    const[isLogin, setIsLogin] = useState(true)
  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
        <div className='glass p-8 rounded-2xl w-[25rem] h-[35rem] m-auto flex flex-col '>
            <div className='flex gap-5 items-center  justify-center text-xs text-white  rounded-full p-2  mb-8 w-[10rem] h-[3rem] '>
                <button
                    className={isLogin ? "liquid-glass" : "cursor-pointer w-[9rem] py-2 text-white"}
                    onClick={() => setIsLogin(true)}
                >
                    Sign in
                </button>

                <button
                    className={!isLogin ? "liquid-glass" : "cursor-pointer w-[9rem] py-2 text-white"}
                    onClick={() => setIsLogin(false)}
                >
                    Sign up
                </button>
            </div>

            <div>
                {isLogin ? <Signin /> : <Signup />}
            </div>
        </div>
    </div>
  )
}

export default Login