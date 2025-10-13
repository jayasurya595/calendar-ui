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
   const lastDayOfMonth = new Date(displayYear, displayMonth, months[displayMonth].days).getDay();
   const monthAndYear = document.querySelector(".MMYY");
   const container = document.querySelector(".wrapper");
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
      if (i === dateOfToday.getDate() && displayMonth === dateOfToday.getMonth() && displayYear === dateOfToday.getFullYear()) {
         date.style.backgroundColor = "#000000"
         date.style.color = "#ffffff"
         date.style.borderRadius = "2px"
      }
      addingDates.appendChild(date);
   }
   for (let i = 1; lastDayOfMonth + i <= 6; i++) {
      const nextMonth = document.createElement("div");
      nextMonth.className = "nextMonth";
      nextMonth.textContent = i;
      addingDates.appendChild(nextMonth);
   }
   const totalCells = addingDates.children.length;
   if (totalCells > 35) {
      container.classList.add("six-rows");
   } else {
      container.classList.remove("six-rows");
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
   if (currentMonthIndex >= 0) {
      currentMonthIndex = currentMonthIndex - 1;
      prevMonthArg = currentMonthIndex;
      prevYearArg = currentYear;
   }
   if (currentMonthIndex === -1) {
      currentMonthIndex = 11;
      prevMonthArg = currentMonthIndex;
      currentYear=currentYear-1;
      prevYearArg = currentYear;
   }
   displayCalendarMonth(prevMonthArg, prevYearArg);
})
nextMonthBtn.addEventListener("click", () => {
   let nextYearArg;
   let nextMonthArg;
   if (currentMonthIndex <= 11) {
      currentMonthIndex = currentMonthIndex + 1;
      nextMonthArg = currentMonthIndex;
      nextYearArg = currentYear;
   }
   if (currentMonthIndex === 12) {
      currentMonthIndex = 0;
      nextMonthArg = currentMonthIndex;
       currentYear=currentYear+1;
       nextYearArg = currentYear;
   }
   displayCalendarMonth(nextMonthArg, nextYearArg);
})
