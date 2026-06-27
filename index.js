const increasebtn = document.getElementById("increasebtn")
const decreasebtn = document.getElementById("decreasebtn")
const resetbtn = document.getElementById("resetbtn")
const counterlabel = document.getElementById("counterlabel")
count = 0

increasebtn.onclick = function(){
    count++; 
    counterlabel.textContent = count;
}
decreasebtn.onclick = function(){
    count--; 
    counterlabel.textContent = count;
}
resetbtn.onclick = function(){
    count=0; 
    counterlabel.textContent = count;
}