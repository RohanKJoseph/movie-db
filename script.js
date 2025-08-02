
let infoBttn=document.getElementById("btn");

infoBttn.addEventListener("click",function(){

    let tooltip = document.getElementById("tooltip");
    let bg = document.getElementById("cards");
    if (tooltip.classList.contains("show")) {
        tooltip.classList.remove("show");  // Hide tooltip
        infoBttn.innerHTML="More info";
        bg.style.height="310px";
    } else {
        tooltip.classList.add("show");  // Show tooltip
        infoBttn.innerHTML="Close";
        bg.style.height="400px";
    }
});

const APILINK = "https://api.themoviedb.org/3/movie/popular?api_key=ac7a147b0d640abf9230def832f50765&page=1";
const IMG_PATH = "https://image.tmdb.org/t/p/w500"; 
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?api_key=ac7a147b0d640abf9230def832f50765&query=";

const main = document.getElementById('section');
const form = document.getElementById('form');
const search = document.getElementById('query');

// returnMovies(APILINK);

// function returnMovies(url){
//     fetch(url)
//         .then(res=>{
//             if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
//             return res.json();
//         })
//         .then(function(data){
//             main.innerHTML = ''; // Clear previous movies
//             if (!data.results || data.results.length === 0) {
//                 main.innerHTML = "<h2 clour='white'>No movies found</h2>";
//                 return;
//             }
//             data.results.array.forEach(element => {
//                 const div_card = document.createElement('div');
//                 div_card.setAttribute('class', 'rows');

//                 const div_cols = document.createElement('div');
//                 div_cols.setAttribute('class', 'colm');

                
//             });
//         })
// }