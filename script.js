const apiKey="40e7fb2d";

const moviesEl=document.getElementById("movies");
const watchEl=document.getElementById("watchlist");
const search=document.getElementById("search");

const popup=document.getElementById("popup");
const popupDetails=document.getElementById("popupDetails");
const closeBtn=document.getElementById("closeBtn");

/* WATCHLIST STORAGE */
function getWatch(){return JSON.parse(localStorage.getItem("watch"))||[];}
function saveWatch(list){localStorage.setItem("watch",JSON.stringify(list));}

/* LOAD WATCHLIST */
function loadWatch(){
  watchEl.innerHTML="";
  getWatch().forEach(m=>{
    const div=document.createElement("div");
    div.className="movie";
    div.innerHTML=`<img src="${m.Poster}"><h3>${m.Title}</h3><p>${m.Year}</p>`;
    watchEl.appendChild(div);
  });
}

/* LOAD MOVIES */
function loadMovies(q){
  fetch(`https://www.omdbapi.com/?s=${q}&apikey=${apiKey}`)
  .then(r=>r.json())
  .then(data=>{
    moviesEl.innerHTML="";
    if(!data.Search) return;

    data.Search.forEach(movie=>{
      const div=document.createElement("div");
      div.className="movie";

      div.innerHTML=`
        <img src="${movie.Poster}">
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
        <button>❤️ Save</button>
      `;

      /* SAVE BUTTON */
      div.querySelector("button").onclick=e=>{
        e.stopPropagation();
        let list=getWatch();
        if(!list.find(m=>m.imdbID===movie.imdbID)){
          list.push(movie);
          saveWatch(list);
          loadWatch();
        }
      };

      /* POPUP CLICK */
      div.onclick=()=>{
        fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${apiKey}`)
        .then(r=>r.json())
        .then(d=>{
          popupDetails.innerHTML=`
            <img src="${d.Poster}">
            <h2>${d.Title}</h2>
            <p><b>Genre:</b> ${d.Genre}</p>
            <p><b>Rating:</b> ⭐ ${d.imdbRating}</p>
            <p>${d.Plot}</p>
          `;
          popup.style.display="flex";
        });
      };

      moviesEl.appendChild(div);
    });
  });
}

/* SEARCH */
search.addEventListener("keyup",e=>{
  if(e.key==="Enter") loadMovies(search.value);
});

/* CLOSE POPUP */
closeBtn.onclick=()=>popup.style.display="none";
popup.onclick=e=>{if(e.target===popup) popup.style.display="none";};

/* INITIAL LOAD */
loadMovies("batman");
loadWatch();
