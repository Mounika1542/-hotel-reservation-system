let rooms = [];

// create hotel rooms
function createRooms(){

rooms = [];

for(let floor=1; floor<=10; floor++){

let count = floor === 10 ? 7 : 10;

for(let i=1;i<=count;i++){

let roomNumber = floor*100 + i;

rooms.push({

number:roomNumber,

floor:floor,

booked:false

});

}

}

}

createRooms();
renderRooms();



// show rooms
function renderRooms(){

let hotel = document.getElementById("hotel");

hotel.innerHTML="";

rooms.forEach(room=>{

let div=document.createElement("div");

div.className="room";

if(room.booked){

div.classList.add("booked");

}

div.innerText=room.number;

hotel.appendChild(div);

});

}



// booking function
function bookRooms(){

let count=parseInt(document.getElementById("roomInput").value);

if(!count || count>5){

alert("You can book maximum 5 rooms");

return;

}

let available=rooms.filter(r=>!r.booked);

// try same floor first
let floors={};

available.forEach(r=>{

if(!floors[r.floor]){

floors[r.floor]=[];

}

floors[r.floor].push(r);

});

for(let f in floors){

if(floors[f].length>=count){

let selected=floors[f].slice(0,count);

selected.forEach(r=>r.booked=true);

renderRooms();

return;

}

}

// otherwise take nearest rooms
let selected=available.slice(0,count);

selected.forEach(r=>r.booked=true);

renderRooms();

}



// reset
function resetBooking(){

rooms.forEach(r=>r.booked=false);

renderRooms();

}



// random occupancy
function randomOccupancy(){

rooms.forEach(r=>{

r.booked=Math.random()<0.3;

});

renderRooms();

}