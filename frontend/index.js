const users=[
    {
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },
    {
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female"
    }
]
var curid=0;
function toggleUser(){
    if(curid==0) curid=1;
    else curid=0;
    const userName=document.getElementById("User-Name");
    userName.textContent=users[curid].name;
    const userImage=document.getElementById("User-Image");
    userImage.src=users[curid].image;
    const userGender=document.getElementById("User-Gender");
    userGender.textContent=users[curid].gender;
}
function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
      return res.json();
    })
    .then(function(data)
{
    const userGender=document.getElementById("User-Gender");
    userGender.innerText=data.results[0].gender;
    const userName=document.getElementById("User-Name");
    userName.innerText=data.results[0].name.first+" "+data.results[0].name.last;
    const userImage=document.getElementById("User-Image");
    userImage.src=data.results[0].picture.large;
})
}

