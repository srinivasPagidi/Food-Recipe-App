
// fetch("https://randomuser.me/api?results=50").then(function(response){
//     return response.json()
// }).then(function(data){
//      console.log(data); 
// }).catch(function(error){
//       console.log(error);     
// });


// async function getData() {
//     const response = await fetch("https://randomuser.me/api?results=50");
//     console.log(response);
//     const data = await response.json();
//     console.log(data);
// }
// getData();





const result = document.getElementById("result");
const filter = document.getElementById("filter");
const listItems = [];

filter.addEventListener("input", function(e){
    filterData(e.target.value);  
});

function filterData(searchTerm) {
    listItems.forEach((item) => {
        const matches = item.innerText.toLowerCase().includes(searchTerm.toLowerCase());
        item.classList.toggle("hide", !matches); // Toggle the "hide" class based on the match
    });
}

async function getData() {
    try {
    const response = await fetch("https://randomuser.me/api?results=50");
    console.log(response);
    const data = await response.json();
    console.log(data); 

    result.innerHTML = "";

    results.forEach(function(eachItem){
       const li = document.createElement("li");
       li.innerHTML = `
           <img src="${eachItem.picture.large}" alt="${eachItem.name.first}">
           <div class="user-info">
               <h4>${eachItem.name.first} ${eachItem.name.last}</h4>
               <p>${eachItem.location.city}, ${eachItem.location.country}</p>
           </div>
       `
       listItems.push(li);
       result.appendChild(li);
    });
} catch (error) {
    console.error("Error fetching data:", error);
  }
} 
getData(); 






