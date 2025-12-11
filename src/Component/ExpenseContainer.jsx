import React from 'react'
import {useState} from 'react'
import History from './History'
import BalanceContainer from './BalanceContainer';
function ExpenseContainer() {
    const[items,setitems]=useState("");
    const[amount,setamount]=useState(0);
    const [Expense,setExpense]=useState([]);

    function handleitem(e) {
        setitems(e.target.value)
    }

    function handleamount(e) {
        setamount(e.target.value)
    }

    function handleSubmit(e) {
        e.preventDefault();
        setExpense([...Expense,{items,amount}])
    }
    return (
        <div className='container'>
            <div>
                <BalanceContainer Expense={Expense}/>
            </div>
            <div>
                <h1>Add Expenses</h1>
                <form onSubmit={handleSubmit} className='form-section'>
                    <input type="text" placeholder="add Expense" value={items} onChange={handleitem}/>
                    <input type="number" placeholder="add amount" value={amount} onChange={handleamount}/>
                    <button>Add amount</button>
                </form>
            </div>
            <div>
                <History ExpenseData={Expense}/>
            </div>
        </div>
    );
}

export default ExpenseContainer;