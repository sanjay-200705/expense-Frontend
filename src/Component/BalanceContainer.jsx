import React from 'react'

function BalanceContainer(props) {
    const {Expense}=props;
    let income=0;
    let expense=0;
    let bal=0;
    Expense.forEach((data)=>{
        if(data.amount>0){
            income=income+ parseInt(data.amount);
        }else{
            expense=expense + parseInt(data.amount);
        }
    })
  return (
    <div>
        <h1>Balance</h1>
        <div className='Balance-container'>
            <div className='income-container'>
                <h3>Income</h3>
                <h3>₹{income}</h3>
            </div>
            <div className='Expense-container'>
                <h3>Expense</h3>
                <h3>₹{expense}</h3>
            </div>
            <div className='Bal-container'>
                <h3>Balance</h3>
                <h3>₹{bal=income+expense}</h3>
            </div>
        </div>
    </div>
  )
}

export default BalanceContainer;