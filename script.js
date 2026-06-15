const room =
document.getElementById("room");


const color =
document.getElementById("roomColor");



color.addEventListener("input",()=>{

room.style.background=color.value;

});




function addItem(name){


let item=document.createElement("div");


item.className="item";


item.innerHTML=

name+
"<span> ✖</span>";



item.style.left="100px";

item.style.top="100px";



room.appendChild(item);





let offsetX;
let offsetY;
let moving=false;



item.addEventListener("mousedown",(e)=>{


moving=true;


offsetX=
e.clientX-item.offsetLeft;


offsetY=
e.clientY-item.offsetTop;


item.style.cursor="grabbing";


});





document.addEventListener("mousemove",(e)=>{


if(moving){


item.style.left=
e.clientX-offsetX+"px";


item.style.top=
e.clientY-offsetY+"px";


}


});





document.addEventListener("mouseup",()=>{


moving=false;


item.style.cursor="grab";


});





// delete

item.querySelector("span")
.onclick=()=>{


item.remove();


};



}




function saveRoom(){


localStorage.setItem(

"design",

room.innerHTML

);


alert("Saved");

}




window.onload=()=>{


let data=
localStorage.getItem("design");


if(data){

room.innerHTML=data;

}


}




function clearRoom(){


room.innerHTML="<h2>My Room</h2>";

localStorage.removeItem("design");


}




function downloadRoom(){


html2canvas(room).then(canvas=>{


let link=document.createElement("a");


link.download="my-room.png";


link.href=canvas.toDataURL();


link.click();


});


}