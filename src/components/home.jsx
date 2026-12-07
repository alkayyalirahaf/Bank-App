import { useContext } from 'react';
import { BankContext } from '../context/BankProvider';
import AccountCard from '../components/AccountCard'

function Header(){
    return <>
    
       <header>
            <h1>Bank App</h1>
            <nav>
                <a href="/">Home</a>
                <a href="/accounts">Accounts</a>
            </nav>
        </header>
    
    </>
}

function Main(props){
 const { state} = useContext(BankContext);

    return <>
        <main>
      <h2>Bank Accounts</h2>

      <div className="accounts-container">
        {state.accounts.map(account => (
          <AccountCard
            key={account.id}
            accountId={account.id}
          />
        ))}
      </div>
    </main>
    
    </>
}


function Footer(){
    return <>
    
     <footer>
            <p>© 2026 Bank App. All rights reserved.</p>
        </footer>
    </>
}

export default Header
export { Main,Footer}

