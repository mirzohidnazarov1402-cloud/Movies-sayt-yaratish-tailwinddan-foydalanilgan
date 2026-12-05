const elResult = document.querySelector(".result")
const elList = document.querySelector(".list")

elResult.textContent = films.length

function renderMovies() {
    films.forEach((item) => {
        // element yaratish
        const newCard = document.createElement("div")
        const newImage = document.createElement("img")
        const innerBox = document.createElement("div")
        const newTitle = document.createElement("h1")
        const newText = document.createElement("p")
        const newBtn = document.createElement("button")

        // set attributi
        newCard.setAttribute('class', 'bg-white rounded-2xl shadow-2xl')
        newImage.setAttribute('class', 'rounded-t-2xl w-full h-[400px]')
        innerBox.setAttribute('class', 'p-5')
        newTitle.setAttribute('class', 'text-2xl mb-6 font-bold')
        newText.setAttribute('class', 'text-base font-semibold mb-7')
        newBtn.setAttribute('class', 'bg-blue-400 text-white py-3 px-6 rounded-2xl border-0')
        newImage.setAttribute('src', item.poster)
        

        // genres
        const genreList = document.createElement("ul")

        item.genres.forEach((genre) =>{
            const newLi = document.createElement("li")

            newLi.textContent = genre

            newLi.setAttribute('class', 'font-bold')

            genreList.appendChild(newLi)
        })

        // textContent 
        newTitle.textContent = item.title.length > 15 ? item.title.slice(0, 15) + "..." : item.title
        newText.textContent = item.overview.slice(0, 55) + "..."
        newBtn.textContent = "Bookmark"

        // appenchild
        innerBox.appendChild(newTitle) 
        innerBox.appendChild(newText)
        innerBox.appendChild(newBtn)
        innerBox.appendChild(genreList)
        newCard.appendChild(newImage)
        newCard.appendChild(innerBox)
        elList.appendChild(newCard)
    })
}

renderMovies()