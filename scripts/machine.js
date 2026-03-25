// console.log('hello from machine js');
function getValueFromInput(id) {
    const input = document.getElementById(id);
    const Value = input.value;
    // console.log(Value);
    return Value;
}

function getBalance() {
    const balance = document.getElementById('balance').innerText;
    // console.log(balance);
    return Number(balance);
}

function setBalance(value) {
    document.getElementById('balance').innerText = value;
    // console.log(value);
}

// hide menu items
function showOnly(id){
    const addmoney = document.getElementById('addmoney');
    const cashout = document.getElementById('cashout');
    const transfermoney = document.getElementById('transfermoney');
    const bonus = document.getElementById('bonus');
    const paybill = document.getElementById('paybill');
    const history = document.getElementById('history');

    addmoney.classList.add('hidden');
    cashout.classList.add('hidden');
    transfermoney.classList.add('hidden');
    bonus.classList.add('hidden');
    paybill.classList.add('hidden');
    history.classList.add('hidden');

    const selected = document.getElementById(id);
    selected.classList.remove('hidden');

}
