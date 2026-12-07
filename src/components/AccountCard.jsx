import { useContext } from 'react';
import { BankContext } from '../context/BankProvider';

function AccountCard({ accountId }) {

  const { state, deleteAccount } = useContext(BankContext);

  const account = state.accounts.find(
    account => account.id === accountId
  );

  if (!account) return null;

  return (
    <div className="account-card">
      <h2>{account.customerName}</h2>
      <h3>Account: {account.accountNumber}</h3>
      <h4>Account Type: {account.accountType}</h4>

      <button
        type="button"
        onClick={() => deleteAccount(account.id)}
      >
        Delete Account
      </button>
    </div>
  );
}

export default AccountCard;