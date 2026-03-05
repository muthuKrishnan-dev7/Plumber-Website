let slide=document.getElementById("middle");
let boolean=true;
function toggle(){
    boolean=!boolean;
    if(boolean){
        slide.style.right="0%";
    }
    else{
        slide.style.right="-100%";
    }
}
function toggle2(){
    slide.style.right="-100%";
}

// let Box = document.getElementsByClassName("box"),
// icons = document.getElementsByTagName("i");

// function extend(data){
//     console.log(data);
//     for(let i=0; i<Box.length; i++){
//         if(data===Box[i].id) { 
//             Box[i].classList.add("active");
//         } else {
//             Box[i].classList.remove("active");
//         }
//     };
// }