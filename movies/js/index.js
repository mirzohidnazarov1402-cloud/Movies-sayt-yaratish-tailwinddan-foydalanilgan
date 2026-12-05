const elResult = document.querySelector(".result")
const elList = document.querySelector(".list")
const elSelect = document.querySelector(".select")
const elForm = document.querySelector(".form")
const bookmarkList = document.querySelector(".bookmark-list")

elResult.textContent = films.length
let genres = []
let bookmarked = JSON.parse(localStorage.getItem("bookmarked")) || []
 
// render movies
function renderMovies(movies) {
    movies.forEach((item) => {
        // element yaratish
        const newCard = document.createElement("div");
        const newImage = document.createElement("img");
        const innerBox = document.createElement("div");
        const newTitle = document.createElement("h1");
        const newText = document.createElement("p");
        const newBtn = document.createElement("button");

        // set attributi
        newImage.setAttribute('src', item.poster);
        newCard.setAttribute('class', 'bg-gray-800 rounded-2xl shadow-2xl');
        newImage.setAttribute('class', 'rounded-t-2xl w-full h-[400px]');
        innerBox.setAttribute('class', 'p-5');
        newTitle.setAttribute('class', 'text-2xl text-white mb-4 font-bold');
        newText.setAttribute('class', 'text-base text-white font-semibold mb-7');
        newBtn.setAttribute('class', 'btn mt-6 bookmark-btn');


        // genres
        const genreList = document.createElement("ul")

        item.genres.forEach((genre) => {
            const newLi = document.createElement("li")

            newLi.textContent = genre

            if (!genres.includes(genre)) {
                genres.push(genre)
            }

            newLi.setAttribute('class', 'font-bold text-white')

            genreList.appendChild(newLi)
        })

        // textContent 
        newTitle.textContent = item.title.length > 15 ? item.title.slice(0, 15) + "..." : item.title
        newText.textContent = item.overview.slice(0, 55) + "..."
        newBtn.textContent = "Bookmark"

        // dataset
        newBtn.dataset.bookmarkBtn = item.id

        // appenchild
        innerBox.appendChild(newTitle)
        innerBox.appendChild(newText)
        innerBox.appendChild(genreList)
        innerBox.appendChild(newBtn)
        newCard.appendChild(newImage)
        newCard.appendChild(innerBox)
        elList.appendChild(newCard)
    })
}

renderMovies(films)

// render genres
genres.forEach((genre) => {
    const option = document.createElement("option")

    option.textContent = genre

    elSelect.appendChild(option)

})

elForm.addEventListener("submit", function(event) {
    event.preventDefault()

    const selectValue = elSelect.value

    let foundMovies = []

    films.forEach((movie) => {
       if(movie.genres.includes(selectValue)) {
        foundMovies.push(movie)
       }
    })

    elList.innerHTML = null
    renderMovies(foundMovies)
})

// bookmark

elList.addEventListener("click", function(event) {
       if(event.target.matches(".bookmark-btn")) {
     const foundDataset = event.target.dataset.bookmarkBtn
     const foundMovie = films.find((film) => film.id === foundDataset)

     bookmarked.push(foundMovie)
     bookmarkList.innerHTML = null
     localStorage.setItem("bookmarked", JSON.stringify(bookmarked))
     renderBookmark(bookmarked)
    }
})

function renderBookmark(list) {
    list.forEach((booked) => {
        const newDiv = document.createElement("div")
        const newH4 = document.createElement("h4")
        const newBtn = document.createElement("button")
        
        newH4.textContent = booked.title
        newBtn.textContent = "Delete"

        newBtn.dataset.deleteBtn = booked.id 

        newDiv.setAttribute("class", "flex items-center justify-between w-[50%] bg-white rounded-2xl p-2")
        newH4.setAttribute("class", "")
        newBtn.setAttribute("class", "btn-danger")

        newDiv.appendChild(newH4)
        newDiv.appendChild(newBtn)
        bookmarkList.appendChild(newDiv)
    })
}

renderBookmark(bookmarked)

bookmarkList.addEventListener("click", function(event) {
       if(event.target.matches(".btn-danger")) {
     const foundDataset = event.target.dataset.deleteBtn
     const foundBookmark = bookmarked.findIndex((film) => film.id === foundDataset)

     if(foundBookmark !== -1) {
        bookmarked.splice(foundBookmark, 1)
     }

     bookmarkList.innerHTML = null
     localStorage.setItem("bookmarked", JSON.stringify(bookmarked))
     renderBookmark(bookmarked)
    }
})