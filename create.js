function publish(){

const title = document.getElementById("title").value
const content = document.getElementById("content").value
const file = document.getElementById("image").files[0]

if(!title) return alert("Titolo richiesto")

const reader = new FileReader()

reader.onload = function(){

let posts = JSON.parse(localStorage.getItem("posts")) || []

posts.unshift({

title,
content,
image: reader.result || null,
likes:0,
date: Date.now()

})

localStorage.setItem("posts",JSON.stringify(posts))

window.location="index.html"

}

if(file)
reader.readAsDataURL(file)
else
reader.onload()

}

  window.location.href = "home.html";


}
