let posts = JSON.parse(localStorage.getItem("posts")) || []

const feed = document.getElementById("feed")

function renderPosts(){

feed.innerHTML = ""

posts.forEach((post,index)=>{

const div = document.createElement("div")
div.className="post"

div.innerHTML=`

<h3>${post.title}</h3>

<p>${post.content}</p>

${post.image ? `<img src="${post.image}" width="100%">` : ""}

<p>❤️ ${post.likes}</p>

<button onclick="likePost(${index})">Mi piace</button>

`

feed.appendChild(div)

})

}

function likePost(index){

posts[index].likes++

localStorage.setItem("posts",JSON.stringify(posts))

renderPosts()

}

function goCreate(){

window.location="create.html"

}

function goHome(){

window.location="index.html"

}

renderPosts()