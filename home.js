import { db, auth } from "./firebase.js";

import {

collection,
getDocs,
doc,
updateDoc,
increment

}
from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


const feed = document.getElementById("feed");

const template = document.getElementById("post-template");



loadPosts();



async function loadPosts() {

  feed.innerHTML = "";

  const querySnapshot =
  await getDocs(collection(db,"posts"));


  querySnapshot.forEach((docSnap)=>{

    const post = docSnap.data();

    renderPost(post, docSnap.id);

  });

}



function renderPost(post, postId){

  const clone =
  template.cloneNode(true);

  clone.style.display="block";


  clone.querySelector(".post-title").innerText =
  post.title;

  clone.querySelector(".post-text").innerText =
  post.text;

  clone.querySelector(".like-count").innerText =
  post.likeCount || 0;

  clone.querySelector(".comment-count").innerText =
  post.commentCount || 0;



  updateTimer(clone, post);



  const likeBtn =
  clone.querySelector(".like-btn");


  likeBtn.onclick =
  async ()=>{

    await updateDoc(
      doc(db,"posts",postId),
      {
        likeCount: increment(1),
        expiresAt:
        post.expiresAt.toMillis()
        + 3600000
      }
    );

    loadPosts();

  };



  feed.appendChild(clone);

}



function updateTimer(element, post){

  const timer =
  element.querySelector(".post-timer");

  const now = Date.now();

  const expire =
  post.expiresAt.toMillis();

  const diff =
  expire - now;


  if(diff <= 0){

    timer.innerText="expired";

    return;

  }


  const hours =
  Math.floor(diff/3600000);

  const minutes =
  Math.floor(
  (diff%3600000)/60000
  );

  timer.innerText =
  `⏳ ${hours}h ${minutes}m`;

}



setInterval(loadPosts,60000);