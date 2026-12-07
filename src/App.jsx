import './App.css'
import Header from './components/home'
import { Main, Footer } from './components/home'
import AddAccount from './components/AddAccount'

function App() {

  return (
    <>
      <Header />

      <AddAccount />
        <Main  />
      <Footer />
    </>
  )
}

export default App
