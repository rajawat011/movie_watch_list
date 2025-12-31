

let movieName = document.getElementById("movie-name")
let movieData = []


document.body.addEventListener('click', (e) =>{
    if(e.target.dataset.remove) {
        handleremoveBtn(e.target.dataset.remove)
    }

    if (e.target.id == "movie-search") {
        getMovieData()  
    }  
})


function getMovieData () {
    fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=3c5297ff&t=${movieName.value}`)
        .then(res => res.json())
        .then(data => {
            let obj = {
                    img: data.Poster,
                    title: data.Title,
                    genre: data.Genre,
                    story: data.Plot,
                    time: data.Runtime,
                    ratings: data.Ratings[0].Value,
                    id: data.imdbID,
                    remove: false,
                    watchlist: false
                }

            if (!movieData.includes(obj)) {
                movieData.push(obj)
            }
            render()
           
        })
}




function getFeedHtml() {
    let feedHtml = ""

    movieData.forEach(function(movie) {
        feedHtml += `
                        <section class="result" id="result">
                            <button  data-remove ="${movie.id}" class="remove">&#10060;</button>
                            <img class="poster" src= ${movie.img}>
                            <div class="movie-data">
                                <dt>
                                    <h1>${movie.title}</h1> 
                                    <p class="ratings"><i class="fa-solid fa-star"></i> ${movie.ratings}</p>
                                </dt>
                                <dl>
                                    <dd>${movie.time}</dd>
                                    <dd>${movie.genre}</dd>
                                    <dd class="add-btn">
                                        <button type ="button" class="add" data-watchlist="${movie.id}">
                                            <span>&#10133;</span>
                                        </button>
                                        <p class="watchlist">Watchlist</p>
                                    <dd>
                                </dl>
                                <artical class="plot">${movie.story}</artical>
                            </div>
                        </section>
                    `
        
    })

    return feedHtml
}

function render() {
    document.getElementById("main").innerHTML = getFeedHtml()
                             
}

function handleremoveBtn(movieId) {
    console.log(" in fun remove")
    const movieRemoveObj = movieData.filter((movie)=>{
        return movie.id === movieId
    })[0]

    if(!movieRemoveObj.remove) {
        console.log("in 1st if")
       const elementToRemove = document.getElementById("result")
       if(elementToRemove) {
            console.log("in 2nd if")
            elementToRemove.remove()
       }
    }
    render()

} 
