
import { useState } from 'react';


function Form({addAccount}) {

const [customerName, setCustomerName] = useState("");
const [accountNumber, setAccountNumber] = useState("");
const [accountType, setAccountType] = useState("");


function handleSubmit(e) {
  e.preventDefault();

  const newAccount = {
    id: Date.now(),
    customerName,
    accountNumber,
    accountType
  };

  addAccount(newAccount);

}


  return (
    <form onSubmit={handleSubmit}>

      <input type="text" placeholder="Customer Name" value = {customerName} onChange={(e) => setCustomerName(e.target.value)} />

      <input type="text" placeholder="Account Number"  value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} />
      <input type="text" placeholder="Account Type" value = {accountType} onChange={(e) => setAccountType(e.target.value)}/>

      <button type="submit">Add Account</button>
    </form>
  );
}

export default Form