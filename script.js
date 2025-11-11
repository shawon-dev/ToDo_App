let post=document.querySelector(".post");
let name0=document.querySelector(".name0");
let caption=document.querySelector(".caption");
let postBtn=document.querySelector(".postBtn");
let update=document.querySelector(".update");


let EditStor;


let arr=[];



postBtn.addEventListener("click",()=>{
  
if(!name0.value) {
name0.value="";
name0.placeholder="please enter your name:";
name0.style.borderColor="red";
}else if(!caption.value) {
caption.value="";
caption.placeholder="please enter your caption:";
caption.style.borderColor="red";
}else {
  arr.push({
        name0: name0.value,
        caption: caption.value
    });


    post.innerHTML="";
    show();


    name0.value="";
    caption.value="";
    caption.placeholder="enter your caption";
    name0.placeholder="enter your name";
    name0.style.borderColor="";
    caption.style.borderColor="";
}});

update.addEventListener("click",()=>{
  arr[EditStor].name0=name0.value
  arr[EditStor].caption=name0.caption

  post.innerHTML=""
  show();
  update.style="display:none"
  postBtn.style="display:inline-block"


  name0.value="";
  caption.value="";
})








function show(){
    arr.map((item)=>{
        post.innerHTML +=
`<div class="card mt-4" style="width: 18rem;">

  <div class="card-body">
    <h5 class="card-title">${item.name0}</h5>
    <p class="card-text">${item.caption}</p>
    <button type="button" class="edit btn btn-primary">edit</button>
    <button type="button" class="delete btn btn-danger">delete</button>
  </div>
</div>`;
    });

let deleteBtn=document.querySelectorAll(".delete")                                                /*delete code*/
let convertdeleteBtn=Array.from(deleteBtn)

convertdeleteBtn.map((item,index)=>{
  item.addEventListener("click",()=>{
    arr.splice(index,1)
    post.innerHTML="";
 show()
  })
})

  let editBtn=document.querySelectorAll(".edit")
  let converteditBtn=Array.from(editBtn)

   converteditBtn.map((item,index)=>{
   item.addEventListener("click",()=>{

    name0.value=arr[index].name
    caption.value=arr[index].caption

    EditStor=index

    update.style=" display: inline-block"
    postBtn.style=" display: none"

   

  })
})

}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      


