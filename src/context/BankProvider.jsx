import { createContext, useState, useEffect } from "react";
import axiosInstance from "../axiosInstance";

export const BankContext = createContext(null);

export function BankProvider({ children }) {

  const [state, setState] = useState({ accounts: [], numberOfAccounts: 0 });


  async function getAccounts() {
    try {
      const response = await axiosInstance.get("/accounts");

      setState({
        accounts: response.data,
        numberOfAccounts: response.data.length
      });
    } catch (error) {
      console.log(error);
    }
  }


  useEffect(() => { getAccounts() }, []);




  //function to send newaccount to Form component 
  async function addAccount(newAccount) {
    try {
      const response = await axiosInstance.post("/accounts", newAccount);

      setState(prevState => ({
        accounts: [...prevState.accounts, response.data],
        numberOfAccounts: prevState.accounts.length + 1
      }));

    } catch (error) {
      console.log(error);
    }
  }




  async function deleteAccount(id) {
  try {
    await axiosInstance.delete(`/accounts/${id}`);

    setState(prevState => ({
      accounts: prevState.accounts.filter(account => account.id !== id),
      numberOfAccounts: prevState.accounts.length - 1
    }));

  } catch (error) {
    console.log(error);
  }
}



  return (
    <BankContext.Provider
      value={{
        state,
        addAccount,
        deleteAccount
      }}
    >
      {children}
    </BankContext.Provider>
  );

}

export default BankProvider


