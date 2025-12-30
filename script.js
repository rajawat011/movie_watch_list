let movieName = document.getElementById("movie-name")

let movieDataArr = []


document.body.addEventListener('click', (e)=>{

    let id = e.target.id;

    if (id == "movie-search") {
        fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=3c5297ff&t=${movieName.value}`)
        .then(res => res.json())
        .then(data => {
            console.log(data)

            movieDataArr.unshift(   
                document.getElementById("main").innerHTML += `
                    <section class="result">
                        <img class="poster" src= ${data.Poster}>
                        <div class="movie-data">
                            <dt>
                                <h1>${data.Title}</h1> 
                                <p class="ratings"><i class="fa-solid fa-star"></i> ${data.Ratings[0].Value}</p>
                            </dt>
                            <dl>
                                <dd>${data.Runtime}</dd>
                                <dd>${data.Genre}</dd>
                                <dd class="add-btn">
                                    <button type ="button" class="add">
                                        <span>&#10133;</span>
                                    </button>
                                    <p class="watchlist">Watchlist</p>
                                <dd>
                            </dl>
                            <artical class="plot">${data.Plot}</artical>
                        </div>
                    </section>
                `
            )
                 
        })     

    }  

})

