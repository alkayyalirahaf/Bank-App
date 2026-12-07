import { createContext,useState, useEffect} from "react";
import App from "../App";

export const BankContext = createContext(null);

export function BankProvider() {

      const initState = () => {

    const savedAccounts = localStorage.getItem("accounts")

    if (savedAccounts) {
      const accounts = JSON.parse(savedAccounts);
      return {
        accounts: accounts,
        numberOfAccounts: accounts.length
      };
    }


    return {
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
  };
  const [state, setInitState] = useState(initState);

  useEffect(() => {
    localStorage.setItem("accounts", JSON.stringify(state.accounts));
  }, [state.accounts]);


  //function to send newaccount to Form component 
  function addAccount(newAccount) {
    setInitState(prevState => ({
      accounts: [...prevState.accounts, newAccount],
      numberOfAccounts: prevState.accounts.length + 1
    }));
  }


  function deleteAccount(id) {

    setInitState(prevState => ({

      accounts: prevState.accounts.filter(account => account.id !== id),
      numberOfAccounts: prevState.accounts.length - 1
    }));
  }



  return (
  <BankContext.Provider
    value={{
      state,
      addAccount,
      deleteAccount
    }}
  >
    <App />
  </BankContext.Provider>
);

}

export default BankProvider