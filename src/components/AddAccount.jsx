

import { useState, useContext } from 'react';
import { BankContext } from '../context/BankProvider';

function Form() {

const { addAccount } = useContext(BankContext);

const [formData, setFormData] = useState({
  customerName: "",
  accountNumber: "",
  accountType: ""
});

  function handleSubmit(e) {
    e.preventDefault();

    const newAccount = {
      id: Date.now(),
      customerName: formData.customerName,
      accountNumber: formData.accountNumber,
      accountType: formData.accountType
    };

    addAccount(newAccount);

  }


  return (
    <form onSubmit={handleSubmit}>

      <input type="text" placeholder="Customer Name" value={formData.customerName} onChange={(e) => setFormData({ ...formData, customerName: e.target.value })} />

      <input type="text" placeholder="Account Number" value={formData.accountNumber} onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })} />
      <input type="text" placeholder="Account Type" value={formData.accountType} onChange={(e) => setFormData({ ...formData, accountType: e.target.value })} />

      <button type="submit">Add Account</button>
    </form>
  );
}

export default Form