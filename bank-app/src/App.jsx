import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/home'  
import {Main,Footer} from './components/home'  
import Form from './components/Form'  


function App() {

const [initState, setInitState] = useState(
{
  accounts: [
    {
      id: 1,
      customerName: "Israa Othman",
      accountNumber: "123456",
      accountType: "Savings"
    },
    {
      id: 2,
      customerName: "Ahmad Zahran",
      accountNumber: "987654",
      accountType: "Student accounts"
    },
    {
      id: 3,
      customerName: "Sara Khalil",
      accountNumber: "456789",
      accountType: "Current"
    },
    {
      id: 4,
      customerName: "Omar Nasser",
      accountNumber: "654321",
      accountType: "Savings"
    },
    {
      id: 5,
      customerName: "Lina Haddad",
      accountNumber: "789123",
      accountType: "Student accounts"
    },
    {
      id: 6,
      customerName: "Yazan Saleh",
      accountNumber: "321987",
      accountType: "Current"
    },
    {
      id: 7,
      customerName: "Maya Ibrahim",
      accountNumber: "147258",
      accountType: "Savings"
    },
    {
      id: 8,
      customerName: "Khaled Samir",
      accountNumber: "369852",
      accountType: "Student accounts"
    }
  ],

  numberOfAccounts: 8

})


  return (
    <>
<Header/>
  <Form />

<Main accounts = {initState.accounts}/>
<Footer/>
    </>
  )
}

export default App
