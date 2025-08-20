const form = document.querySelector(".form");
const fname = document.querySelector(".fname");
const lname = document.querySelector(".lname");
const email = document.querySelector(".email");
const number = document.querySelector(".number");
const occupation = document.querySelector(".occupation");
const guest = document.querySelector(".guest");
const firstname = document.querySelector(".firstname");
const occup = document.querySelector(".occup");
const seatNumber = document.querySelector(".seat-number");
const ticketNumber = document.querySelector(".ticket-number");
const inputContainer = document.querySelector(".input-container");
const ticketContainer = document.querySelector(".ticket-container");


//GET YOUR SEAT ACCRDING TO WHEN YOU APPLY
const maximumSeat = 5;
let currentseat = 1;
let occupiedSeats = [];

let seats = function(){

if (occupiedSeats.length>=maximumSeat){
console.log("no seats")
}else{
  occupiedSeats.push(currentseat);
  console.log("you", currentseat);
  currentseat++;
  console.log('all', occupiedSeats);
}
}



form.addEventListener("submit", function(e){
  e.preventDefault();

  seats()

  //getting the last four digits of phone number
  const limit = function () {
    if (number.value.length > 11 || number.value.length < 11) {
      alert("Phone number must be exactly 11 digits");
      return false;
    } else {
      return true;
    }
  };
  limit();

 let change = number.value.toString();
  let rep = change.slice(7, 11);
  console.log(rep);


   //For the ticket
  const ticket = Math.floor(Math.random() * 99999999);

  //Transferring values to where they should be
  guest.textContent = fname.value;
  firstname.textContent = `Name: ${fname.value} ${lname.value}`;
  occup.textContent = `Occupation: ${occupation.value}`;
  seatNumber.textContent = `Seat Number: ${currentseat}`;
  ticketNumber.textContent = `Ticket ID: B&U${rep} / ${ticket}`;

  //Making sure no feild is empty
  if (
    name.value == "" ||
    lname.value == "" ||
    occupation.value == "" ||
    number.value == "" ||
    email.value == ""
  ) {
    alert("Fill all the gaps on the form");
    console.log("here");
    return false;
  }

  inputContainer.style.display = "none";
  ticketContainer.style.display = "flex"; 

})




