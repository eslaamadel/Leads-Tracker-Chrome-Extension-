let myLeads = [];
const inputEl = document.getElementById("input-el");
const saveBtn = document.getElementById("save-btn");
const tabBtn = document.getElementById("tab-btn");
const delBtn = document.getElementById("delete-btn");
const ulEl = document.getElementById("ul-el");
let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

// note for local storage
/*localstorage always need string  
 if you want to put anything else use json.stringify() as the example becasue it convert to string
 and when you need to get the value of localstorage and want to get back thier type as it was
 use jason.parse (always get anything to its default)
*/

if (leadsFromLocalStorage) {
  myLeads = leadsFromLocalStorage;
  render(myLeads);
}

tabBtn.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    render(myLeads);
  });
});

saveBtn.addEventListener("click", () => {
  if (inputEl.value) {
    myLeads.push(inputEl.value);
    inputEl.value = "";
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    render(myLeads);
  }
});

delBtn.addEventListener("click", () => {
  myLeads = [];
  localStorage.clear();
  render(myLeads);
});

// mehod 1
/* function render(leads) {
  ulEl.innerHTML = "";a
  for (let i = 0; i < leads.length; i++) {
    ulEl.innerHTML += `<li>${leads[i]}</li>`;
  }
} */

//method 2 is best for performance
function render(leads) {
  let listItem = "";
  for (let i = 0; i < leads.length; i++) {
    listItem += `<li><a href="${leads[i]}" target ="_blank">${leads[i]}</a></li>`;
  }
  ulEl.innerHTML = listItem;
}
