import React from 'react'
import Google from '../assets/Images/Register/Google.png';
function LoginPage() {
  return (
    <div>
      <p className='flex justify-center'>Login</p>
      <form class="bg-white w-auto px-8 pt-6 pb-8 mb-4">
        
        <div class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2" for="Email">
            Email
          </label>
          <input class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Email" />
        </div>
        <div class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2" for="Password">
            Password
          </label>
          <input class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="password" placeholder="Password" />
        </div>
        <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="button">
          Login
        </button>

        <button className="flex w-50 items-center mt-5 border-2 rounded-2xl p-1" type="button">
          <img src={Google} alt="Google" className='w-10 h-10' />
          Login With Google
        </button>
        </form>
    </div>
  )
}

export default LoginPage
