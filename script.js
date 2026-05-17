// LOAD EVENTS FROM LOCAL STORAGE

let events =
JSON.parse(
localStorage.getItem("events")
) || [

{
id:1,
title:"AI Bootcamp",
category:"Technology",
seats:30,
registered:10
},

{
id:2,
title:"Football Tournament",
category:"Sports",
seats:40,
registered:15
},

{
id:3,
title:"Debate Competition",
category:"Education",
seats:20,
registered:5
}

];


// HTML ELEMENTS

const eventContainer =
document.getElementById(
"eventContainer"
);

const totalEvents =
document.getElementById(
"totalEvents"
);

const registeredStudents =
document.getElementById(
"registeredStudents"
);

const remainingSeats =
document.getElementById(
"remainingSeats"
);

const eventForm =
document.getElementById(
"eventForm"
);

const titleInput =
document.getElementById(
"title"
);

const categoryInput =
document.getElementById(
"category"
);

const seatsInput =
document.getElementById(
"seats"
);

const searchInput =
document.getElementById(
"search"
);


// SAVE TO LOCAL STORAGE

function saveData(){

localStorage.setItem(
"events",
JSON.stringify(events)
);

}


// UPDATE STATISTICS

function updateStats(){

totalEvents.textContent =
events.length;

let totalRegistered =
events.reduce(
(sum,event)=>
sum + event.registered,
0
);

registeredStudents.textContent =
totalRegistered;

let remaining =
events.reduce(
(sum,event)=>
sum +
(
event.seats -
event.registered
),
0
);

remainingSeats.textContent =
remaining;

}


// RENDER EVENTS

function renderEvents(
filteredEvents = events
){

eventContainer.innerHTML =
"";

filteredEvents.forEach(
event=>{

let card =
document.createElement(
"div"
);

card.className =
"bg-white p-6 rounded shadow";

card.innerHTML = `

<h3 class="text-xl font-bold mb-2">
${event.title}
</h3>

<p>
Category:
${event.category}
</p>

<p>
Total Seats:
${event.seats}
</p>

<p>
Registered:
${event.registered}
</p>

<p>
Remaining:
${
event.seats -
event.registered
}
</p>

<div class="mt-4 flex gap-2">

<button
class="register bg-green-600 text-white px-4 py-2 rounded"
>

Register

</button>

<button
class="cancel bg-red-600 text-white px-4 py-2 rounded"
>

Cancel

</button>

</div>

`;

eventContainer.appendChild(
card
);


// REGISTER BUTTON

card
.querySelector(
".register"
)
.addEventListener(
"click",
()=>{

registerEvent(
event.id
);

}
);


// CANCEL BUTTON

card
.querySelector(
".cancel"
)
.addEventListener(
"click",
()=>{

cancelRegistration(
event.id
);

}
);

});

updateStats();

}


// REGISTER FUNCTION

function registerEvent(id){

let event =
events.find(
item =>
item.id === id
);

if(
event.registered <
event.seats
){

event.registered++;

saveData();

renderEvents();

}else{

alert(
"No seats available"
);

}

}


// CANCEL FUNCTION

function cancelRegistration(id){

let event =
events.find(
item =>
item.id === id
);

if(
event.registered > 0
){

event.registered--;

saveData();

renderEvents();

}

}


// ADD EVENT

eventForm.addEventListener(
"submit",
function(e){

e.preventDefault();

let title =
titleInput.value.trim();

let category =
categoryInput.value.trim();

let seats =
parseInt(
seatsInput.value
);


// VALIDATION

if(
title === "" ||
category === "" ||
isNaN(seats) ||
seats <= 0
){

alert(
"Please fill all fields correctly"
);

return;

}


let newEvent = {

id:Date.now(),

title:title,

category:category,

seats:seats,

registered:0

};


events.push(
newEvent
);

saveData();

renderEvents();

eventForm.reset();

}
);


// SEARCH

searchInput.addEventListener(
"input",
function(){

let value =
searchInput.value
.toLowerCase();

let filtered =
events.filter(
event =>

event.title
.toLowerCase()
.includes(value)

||

event.category
.toLowerCase()
.includes(value)

);

renderEvents(
filtered
);

}
);


// INITIAL LOAD

renderEvents();