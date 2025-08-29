var popupoverlay=document.querySelector(".popup_overlay")
var popup=document.querySelector(".popup")
var addpopupbtn=document.getElementById("popup_btn")
var cancelbtn=document.getElementById("cancel_popup")
var addbook=document.getElementById("add_book")

addpopupbtn.addEventListener("click",function(){
    Title_input.value="";
    Author_input.value="";
    description_input.value="";
    popupoverlay.style.display="block";
    popup.style.display="block";
})
cancelbtn.addEventListener("click",function(event){
    event.preventDefault();
    popup.style.display="none";
    popupoverlay.style.display="none";
})
var container=document.querySelector(".container")
var book_container=document.querySelector(".book_container")
var Title_input=document.getElementById("book_name")
var Author_input=document.getElementById("author_name")
var description_input=document.getElementById("short_desc")

addbook.addEventListener("click",function(event){
    event.preventDefault();
    popup.style.display="none";
    popupoverlay.style.display="none";
    var div=document.createElement("div")
    div.setAttribute("class","book_container")
    div.innerHTML=`<h2>${Title_input.value}</h2>
    <h5>${Author_input.value}</h5>
    <p>${description_input.value}</p>
    <button onclick="delete_book(event)">Delete</button>`
    container.append(div)
})
function delete_book(event){
    event.target.parentElement.remove();
}
