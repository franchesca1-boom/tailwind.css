//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
import cake from './assets/cake.jpeg.png'

   function App() {
  return (
    <div className="min-h-screen flex items-center justify-between gap-x-40 w-full ">
     

   
         <div className='gap-x-1.5'>
   <h1> WELCOME TO DO's DELICE </h1>
       <p>Delicious homemade cakes just for you</p> </div>
        
      <div className='flex justify-between' >
      <img 
        src={cake}
          alt="cake"
          className=" w-2/3 h-2/3 ml-40"/>
        </div>
  

    </div>
  );
}

      


export default App
