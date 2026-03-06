import React, { useState } from 'react';

const SignInModal = ({ isOpen, onClose }) => {
  const [isSignUpActive, setIsSignUpActive] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="container max-w-4xl mx-auto bg-white rounded-lg shadow-2xl overflow-hidden relative" onClick={(e) => e.stopPropagation()}>
        {/* Sign Up Form */}
        <div className={`form-container sign-up-container absolute top-0 h-full transition-all duration-600 ease-in-out ${isSignUpActive ? 'translate-x-full opacity-100 z-5' : 'translate-x-0 opacity-0 z-1'}`}>
          <form className="flex flex-col items-center justify-center h-full px-12 text-center">
            <h1 className="text-3xl font-bold mb-4">Create Account</h1>
            <div className="social-container mb-6">
              <a href="#" className="border border-gray-300 rounded-full flex items-center justify-center h-10 w-10 text-gray-700 font-bold mx-1 no-underline">f</a>
              <a href="#" className="border border-gray-300 rounded-full flex items-center justify-center h-10 w-10 text-gray-700 font-bold mx-1 no-underline">G</a>
              <a href="#" className="border border-gray-300 rounded-full flex items-center justify-center h-10 w-10 text-gray-700 font-bold mx-1 no-underline">in</a>
            </div>
            <span className="text-sm mb-4">or use your email for registration</span>
            <input type="text" placeholder="Name" className="bg-gray-200 border-none py-3 px-4 my-2 w-full outline-none" />
            <input type="email" placeholder="Email" className="bg-gray-200 border-none py-3 px-4 my-2 w-full outline-none" />
            <input type="password" placeholder="Password" className="bg-gray-200 border-none py-3 px-4 my-2 w-full outline-none" />
            <button className="rounded-full border border-blue-500 bg-blue-500 text-white text-xs font-bold py-3 px-12 uppercase tracking-wider transition-transform duration-75 active:scale-95">Sign Up</button>
          </form>
        </div>

        {/* Sign In Form */}
        <div className={`form-container sign-in-container absolute top-0 h-full transition-all duration-600 ease-in-out ${isSignUpActive ? 'translate-x-full' : 'translate-x-0'} z-2`}>
          <form className="flex flex-col items-center justify-center h-full px-12 text-center">
            <h1 className="text-3xl font-bold mb-4">Sign in</h1>
            <div className="social-container mb-6">
              <a href="#" className="border border-gray-300 rounded-full flex items-center justify-center h-10 w-10 text-gray-700 font-bold mx-1 no-underline">f</a>
              <a href="#" className="border border-gray-300 rounded-full flex items-center justify-center h-10 w-10 text-gray-700 font-bold mx-1 no-underline">G</a>
              <a href="#" className="border border-gray-300 rounded-full flex items-center justify-center h-10 w-10 text-gray-700 font-bold mx-1 no-underline">in</a>
            </div>
            <span className="text-sm mb-4">or use your account</span>
            <input type="email" placeholder="Email" className="bg-gray-200 border-none py-3 px-4 my-2 w-full outline-none" />
            <input type="password" placeholder="Password" className="bg-gray-200 border-none py-3 px-4 my-2 w-full outline-none" />
            <a href="#" className="text-gray-700 text-sm no-underline my-4">Forgot your password?</a>
            <button className="rounded-full border border-blue-500 bg-blue-500 text-white text-xs font-bold py-3 px-12 uppercase tracking-wider transition-transform duration-75 active:scale-95">Sign In</button>
          </form>
        </div>

        {/* Overlay */}
        <div className={`overlay-container absolute top-0 left-1/2 w-1/2 h-full overflow-hidden transition-transform duration-600 ease-in-out z-10 ${isSignUpActive ? '-translate-x-full' : 'translate-x-0'}`}>
          <div className={`overlay bg-gradient-to-r from-blue-400 to-blue-600 text-white relative -left-full h-full w-full transition-transform duration-600 ease-in-out ${isSignUpActive ? 'translate-x-1/2' : 'translate-x-0'}`}>
            <div className={`overlay-panel overlay-left absolute flex flex-col items-center justify-center px-10 text-center top-0 h-full w-1/2 transition-transform duration-600 ease-in-out ${isSignUpActive ? 'translate-x-0' : '-translate-x-1/5'}`}>
              <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
              <p className="text-sm leading-5 mb-8">To keep connected with us please login with your personal info</p>
              <button className="ghost rounded-full border border-white bg-transparent text-white text-xs font-bold py-3 px-12 uppercase tracking-wider transition-colors duration-300 hover:bg-white hover:text-blue-600" onClick={() => setIsSignUpActive(false)}>Sign In</button>
            </div>
            <div className={`overlay-panel overlay-right absolute right-0 flex flex-col items-center justify-center px-10 text-center top-0 h-full w-1/2 transition-transform duration-600 ease-in-out ${isSignUpActive ? 'translate-x-1/5' : 'translate-x-0'}`}>
              <h1 className="text-3xl font-bold mb-4">Hey There!</h1>
              <p className="text-sm leading-5 mb-8">Enter your personal details and start journey with us</p>
              <button className="ghost rounded-full border border-white bg-transparent text-white text-xs font-bold py-3 px-12 uppercase tracking-wider transition-colors duration-300 hover:bg-white hover:text-blue-600" onClick={() => setIsSignUpActive(true)}>Sign Up</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInModal;