const button17 = document.querySelector("#btn-day-one");
const button18 = document.querySelector("#btn-day-two");
const schedule17 = document.querySelector("#day-one");
const schedule18 = document.querySelector("#day-two");



button18.addEventListener('click', () => {
   schedule18.style.display = 'block';
   schedule17.style.display = "none";
   button17.classList.remove('active');
   button18.classList.add('active');
});


button17.addEventListener('click', () => {
   schedule17.style.display = 'block';
   schedule18.style.display = "none";
   button18.classList.remove('active');
   button17.classList.add('active');
});