const imgInput = document.querySelector("#imgInput");
const imgContainer = document.querySelector(".imgContainer");
const preview1 = document.querySelector("#preview1");
const preview2 = document.querySelector("#preview2");
const btns = document.querySelector(".btns");
// drag and drop message in image container
const uploadIcon = document.querySelector("#uploadIcon");
const paraDrag = document.querySelector("#paraDrag");
const removeBtn = document.querySelector("#remove");
const changeBtn = document.querySelector("#change");
const subBtn = document.querySelector("#btn");
const userFullName = document.querySelector("#userFullName");
const userEmail =document.querySelector("#userEmail");
const userName =document.querySelector("#userName");




const placeUserFullName1 = document.querySelector("#placeUserFullName1");
const placeUserFullName2 = document.querySelector("#placeUserFullName2");
const placeUserEmail =document.querySelector("#placeUserEmail");
const placeUserName =document.querySelector("#placeUserName");
const placeDate =document.querySelector("#placeDate");
const placeTicketNum =document.querySelector("#placeTicketNum");
const inputs = document.querySelectorAll(".container input")

// form input error state
const errorEmail =document.querySelector("#errorEmail");
const info = document.querySelector(".info");
const info2  = document.querySelector("#info2");

// download ticket
const downTicket = document.querySelector("#downTicket")
const ticket = document.querySelector(".ticket");


imgContainer.addEventListener("click", () => {
  imgInput.value = "";
  imgInput.click();
});

// file object from click method
imgInput.addEventListener("change", () => {
  let file = imgInput.files[0];
  if (file.size > 500 * 1024) {
    info.style.display ="none";
    info2.style.display = "flex"
  }else{
  fileHandler(file);
  }
});

// file object through drag and drop
imgContainer.addEventListener("dragover", (e) => {
  e.preventDefault();
});

imgContainer.addEventListener("drop", (e) => {
  let file = e.dataTransfer.files[0];
  e.preventDefault();
  fileHandler(file);
});
const fileHandler = (file) => {
  let reader = new FileReader();
  reader.addEventListener("load", () => {
    let imgURL = reader.result;
    preview1.src = imgURL;
    preview2.src = imgURL;
    preview1.style.display = "block";
    btns.style.display = "flex";
    uploadIcon.style.display = "none";
    paraDrag.style.display = "none";
  });

  reader.readAsDataURL(file);
};

removeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  btns.style.display = "none";
  uploadIcon.style.display = "flex";
  paraDrag.style.display = "flex";
  preview1.src = "";
});


subBtn.addEventListener("click", ()=>{
    
const emailCheck = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
if (!userEmail.value.match(emailCheck)) {
   errorEmail.style.display = "flex";
} else {
   document.querySelector("#display2").style.display = "flex";
    document.querySelector("#display1").style.display = "none";

    placeUserFullName1.innerHTML = `Congrats, <span style="background-image: linear-gradient(to right, hsl(7, 86%, 67%), hsl(0, 0%, 100%));
    -webkit-background-clip : text;
    -webkit-text-fill-color : transparent;
    background-clip : text;
    color: transparent;
    display: inline-block;">${userFullName.value}</span> <br> Your ticket is ready.`;
    placeUserFullName2.innerText = userFullName.value;
    placeUserEmail.innerHTML = `We've emailed your ticket to <br> <span style="color : hsl(7, 88%, 67%);"> ${userEmail.value}</span> and will send updates in <br> the run up to the event.`;
    placeUserName.innerText = userName.value;
    placeDate.innerHTML =`${new Date().toLocaleDateString()} / Austin, TX`;
    placeTicketNum.innerHTML = `#${Math.floor(Math.random()* 99999 + 10000)}`;
}
   
})