
let userContainer = document.querySelector(".userContainer");
let searchInput = document.querySelector('#searchInput');

const users = [
  {
    Profile:
      "https://plus.unsplash.com/premium_photo-1673758905770-a62f4309c43c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    name: "Fellipe Ditadi",
    email: "FellipeDitadi@gmail.com",
  },

  {
    Profile:
      "https://plus.unsplash.com/premium_photo-1673758905770-a62f4309c43c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    name: "Fellipe Ditadi",
    email: "FellipeDitadi@gmail.com",
  },

  {
    Profile:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    name: "Abdul Rehman",
    email: "abdulrehman1074@gmail.com",
  },

  {
    Profile:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Fawad khan",
    email: "5959@gmail.com",
  },
]
function renderUsers (arr){
userContainer.innerHTML =''
arr.map(function (obj) {
  let {Profile,name,email} =obj
  let elemDiv = document.createElement("div");
  elemDiv.classList = "userItem";
  elemDiv.innerHTML = `
  <div class="userItem">
          <img src= ${Profile} alt="error image loading">
          <div class="itemDetails">
          <h3>${name}</h3>
          <p>${email}</p>
          </div>
          </div>
  `
  userContainer.append(elemDiv);
});
}
renderUsers(users);




function handleSearch(e){
let serachValue = e.target.value;

let filteredUser = users.filter(obj=>{
  return obj.name.toLowerCase() .includes(serachValue.toLowerCase())
  || obj.email.toLowerCase() .includes(serachValue.toLowerCase())

})
renderUsers(filteredUser);
  
  
}

searchInput.addEventListener('input',handleSearch)

