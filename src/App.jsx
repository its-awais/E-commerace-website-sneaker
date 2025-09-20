
import './App.css'
import Navbar from './component/Navbar'
import Main from './component/Main'

function App() {
 

  return (
    <>
    

      <header className=''>
        <Navbar/>
      </header>
      <main className='flex justify-center gap-12  pt-24  w-full h-full'>
        <Main/>
      </main>
    </>
  )
}

export default App
