function addPost(){
  const text=document.getElementById("postText").value;

  fetch("http://localhost:4000/api/posts",{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body:JSON.stringify({text})
  }).then(()=>loadPosts());
}

function likePost(id){
  fetch("http://localhost:4000/api/posts/like/"+id,{
    method:"POST"
  }).then(()=>loadPosts());
}

function loadPosts(){
  fetch("http://localhost:4000/api/posts")
  .then(res=>res.json())
  .then(data=>{
    const div=document.getElementById("posts");
    div.innerHTML="";
    data.forEach(p=>{
      div.innerHTML+=`
        <p>${p.text} ❤️ ${p.likes}
        <button onclick="likePost('${p._id}')">Like</button></p>
      `;
    });
  });
}

loadPosts();
