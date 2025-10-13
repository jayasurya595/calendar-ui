function displayCalendarMonth(displayMonth, displayYear) {
   let daysInFeb = new Date(displayYear, 2, 0).getDate();
   const months = [
      { name: "January", days: 31 },
      { name: "February", days: daysInFeb },
      { name: "March", days: 31 },
      { name: "April", days: 30 },
      { name: "May", days: 31 },
      { name: "June", days: 30 },
      { name: "July", days: 31 },
      { name: "August", days: 31 },
      { name: "September", days: 30 },
      { name: "October", days: 31 },
      { name: "November", days: 30 },
      { name: "December", days: 31 },
   ];
   const dateOfToday = new Date();
   const firstDayOfMonth = new Date(displayYear, displayMonth, 1).getDay();
   const monthAndYear = document.querySelector(".MMYY");
   monthAndYear.textContent = months[displayMonth].name + " " + displayYear;
   const addingDates = document.querySelector(".datesGrid");
   addingDates.innerHTML = "";
   let prevMonthIndex = displayMonth - 1
   if (prevMonthIndex < 0) prevMonthIndex = 11;
   let prevMonthStartingDate = months[prevMonthIndex].days - (firstDayOfMonth - 1);
   let prevMonthEndingDate = months[prevMonthIndex].days;
   for (let i = prevMonthStartingDate; i <= prevMonthEndingDate; i++) {
      const prevMonth = document.createElement("div");
      prevMonth.className = "prevMonth";
      prevMonth.textContent = i;
      addingDates.appendChild(prevMonth);
   }
   // adding date divs in grid
   for (let i = 1; i <= months[displayMonth].days; i++) {
      const date = document.createElement("div");
      date.className = "date";
      date.textContent = i;
      if (i === dateOfToday.getDate() && displayMonth === dateOfToday.getMonth()) {
         date.style.backgroundColor = "#000000"
         date.style.color = "#ffffff"
         date.style.borderRadius = "2px"
      }
      addingDates.appendChild(date);
   }
   
}
let currentDate = new Date();
let currentMonthIndex = currentDate.getMonth();
let currentMonth = currentDate.toLocaleString("en-US", { month: "long" });
let currentYear = currentDate.getFullYear();
displayCalendarMonth(currentMonthIndex, currentYear);
const prevMonthBtn = document.querySelector(".backward");
const nextMonthBtn = document.querySelector(".forward");
prevMonthBtn.addEventListener("click", () => {
   let prevYearArg;
   let prevMonthArg;
   if(currentMonthIndex > 0){
      currentMonthIndex= currentMonthIndex-1;
      prevMonthArg = currentMonthIndex;
      prevYearArg=currentYear;
   }
   if(currentMonthIndex === 0){
      currentMonthIndex = 11;
      prevMonthArg=currentMonthIndex;
      prevYearArg=currentYear-1;
   }
   displayCalendarMonth(prevMonthArg, prevYearArg);
})
nextMonthBtn.addEventListener("click", () => {
   let nextYearArg;
   let nextMonthArg;
   if(currentMonthIndex < 11){
      currentMonthIndex= currentMonthIndex+1;
      nextMonthArg = currentMonthIndex;
      nextYearArg=currentYear;
   }
   if(currentMonthIndex === 11){
      currentMonthIndex=0;
      nextMonthArg = currentMonthIndex;
      nextYearArg = currentYear+1;
   }
   displayCalendarMonth(nextMonthArg,nextYearArg);
})
