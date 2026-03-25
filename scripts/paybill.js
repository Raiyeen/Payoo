document.getElementById('pay-bill-btn').addEventListener('click', function(event){
    const selectedBank = document.getElementById('pay-bill-bank').value;
    console.log(selectedBank);

    if(selectedBank == 'Select Bank'){
        alert('Please select a bank');
        return;
    }

    const billerAccountNumber = getValueFromInput('pay-bill-account-number');
    console.log(billerAccountNumber);

    if(billerAccountNumber.length != 11){
        alert('Invalid biller account number');
        return;
    }

    const payAmount = getValueFromInput('pay-bill-amount');
    console.log(payAmount);

    const currentBalance = getBalance();
    console.log(currentBalance);

    const newBalance = currentBalance - parseFloat(payAmount);
    console.log(newBalance);

    if(newBalance <0){
        alert('Insufficient balance');
        return;
    }

    const payPin = getValueFromInput('pay-bill-pin');
    console.log(payPin);

    if(payPin == '1234'){
        alert(`Bill paid successfully. Your new balance is ${newBalance}`);
        setBalance(newBalance);
        console.log(newBalance);
    } else {
        alert('Invalid pin');
        return;
    }  
});