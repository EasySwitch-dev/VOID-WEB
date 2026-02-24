// create.js

import { db, auth } from "./firebase.js";

import {
collection,
addDoc,
Timestamp
}
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
getStorage,
ref,
uploadBytes,
getDownloadURL
}
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";


const storage = getStorage();


window.publishPost = async function(){

  const title =
  document.getElementById("postTitle").value;

  const text =
  document.getElementById("postText").value;

  const file =
  document.getElementById("postImage").files[0];


  if(!auth.currentUser){

    alert("Login richiesto");

    return;

  }


  let imageUrl = "";


  // upload immagine

  if(file){

    const storageRef =
    ref(storage,
    "posts/" + auth.currentUser.uid + "_" + Date.now());

    await uploadBytes(storageRef, file);

    imageUrl =
    await getDownloadURL(storageRef);

  }


  const now = Date.now();

  const expires =
  now + (24 * 60 * 60 * 1000);


  await addDoc(collection(db,"posts"),{

    userId: auth.currentUser.uid,

    title: title,

    text: text,

    imageUrl: imageUrl,

    createdAt:
    Timestamp.fromMillis(now),

    expiresAt:
    Timestamp.fromMillis(expires),

    likeCount: 0,

    commentCount: 0

  });


  window.location.href = "home.html";

}