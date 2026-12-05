
import React, { useState } from 'react';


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
     const accounts=props.accounts;

    return <>
    {accounts.map(account =>  <div className="account-card" key={account.id}>
            <h2>{account.customerName}</h2>
            <h3>Account : {account.accountNumber}</h3>
            <h4>Acoount Type : {account.accountType}</h4>
            <button type='button' onClick={() => props.deleteAccount(account.id)}>Delete Account</button>
        </div>)}
    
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

