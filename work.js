
function Toggle(){
    let open = document.getElementById("Toggle-bar");
    open.style.display="flex";
}

function Toggleclose(){
    let open = document.getElementById("Toggle-bar");
    open.style.display="none";
}

//-----------------------Toggle Bar------------------------//

function openvdieo(){
    let open = document.querySelector(".Click-Video");
    open.classList.toggle("Video-is-open")
}