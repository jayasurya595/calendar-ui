let currentDate = new Date();
let currentMonth = currentDate.toLocaleString("en-US", { month: "long" });
let currentYear = currentDate.getFullYear();
const monthAndYear = document.querySelector(".MMYY");
monthAndYear.textContent = currentMonth + " " + currentYear;
const addingDates = document.querySelector(".datesGrid")
// first day of the month
const firstDayOfMonth = new Date(currentYear,currentDate.getMonth(),1);
//number of days in february
let days = new Date(currentYear,2,0).getDate();
// number of days in each month
const months = {
   January:31,
   February:days,
   March:31,
   April:30,
   May:31,
   June:30,
   July:31,
   August:31,
   September:30,
   October:31,
   November:30,
   December:31
}
// adding emoty slots until the 1st day of the month
for(let i = 0; i < firstDayOfMonth.getDay(); i++){
    const emptySlot =  document.createElement("div");
    emptySlot.className="emptySlot";
    emptySlot.textContent=" ";
    addingDates.appendChild(emptySlot);
    console.log("empty slot added");
}
// adding date divs in grid
for(let i = 1; i <= months[currentMonth]; i++){
   const date = document.createElement("div");
   date.className="date";
   date.textContent = i;
   if(i===currentDate.getDate()){
    date.style.backgroundColor ="#000000"
    date.style.color="#ffffff"
    date.style.borderRadius="2px"
   }
   addingDates.appendChild(date);
}