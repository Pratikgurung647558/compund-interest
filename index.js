//calcualte interest

function calculateInterest() {
    const totalAmount = document.getElementById('Total-amount');
    const principalInput = document.getElementById('principal');
    const rateInput = document.getElementById('rate');
    const yearsinput = document.getElementById('time');
  

    let principal = Number(principalInput.value);
    let rate = Number(rateInput.value)/100;
    let time = Number(yearsinput.value);    
    let result = principal*Math.pow((1+rate), time);  

    totalAmount.textContent = result
}
