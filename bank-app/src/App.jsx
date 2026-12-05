import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/home'  
import {Main,Footer} from './components/home'  
import Form from './components/Form'  
import { useState, useEffect } from 'react';

function App() {

const [initState, setInitState] = useState(() =>{

  const savedAccounts = localStorage.getItem("accounts")

  if(savedAccounts){
    const accounts = JSON.parse(savedAccounts);
    return {
      accounts:accounts,
      numberOfAccounts:accounts.length
    };
  }


  return{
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

};
});




useEffect(() => {
  localStorage.setItem("accounts", JSON.stringify(initState.accounts));
}, [initState.accounts]);


//function to send newaccount to Form component 
function addAccount(newAccount) {
  setInitState(prevState => ({
    ...prevState,
    accounts: [...prevState.accounts, newAccount],
    numberOfAccounts: prevState.accounts.length + 1
  }));
}


function deleteAccount(id) {

  setInitState(prevState => ({
    ...prevState,
    accounts: prevState.accounts.filter(account => account.id !== id),
    numberOfAccounts: prevState.accounts.length - 1
  }));
}

console.log(initState);
  return (
    <>
<Header/>
  <Form addAccount={addAccount} />

<Main accounts = {initState.accounts}   deleteAccount={deleteAccount} />
<Footer/>
    </>
  )
}

export default App
