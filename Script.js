let count = 0;
const counterDisplay = document.getElementById('counter');
const addBtn = document.getElementById('addBtn');
const resetBtn = document.getElementById('resetBtn');

addBtn.addEventListener('click', () => {
    count++;
    counterDisplay.innerText = count < 10 ? '0' + count : count;
});

resetBtn.addEventListener('click', () => {
    if(confirm("Reset the count to zero?")) {
        count = 0;
        counterDisplay.innerText = '00';
    }
});