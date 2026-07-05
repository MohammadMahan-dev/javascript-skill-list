const skillsList = document.querySelector(".skills-list");
const skills = ["Html","Css","JavaScript","Git","GitHub"];
if(skills.length<=5){
function renderSkills(){
for (const item of skills) {
    const li = document.createElement("li");
    const text = document.createTextNode(item);
    
    li.classList.add("li-item")
    li.appendChild(text);
    skillsList.appendChild(li);
    li.addEventListener("click",function changeColor(){
    const red = Math.floor(Math.random()*256);
    const blue = Math.floor(Math.random()*256);
    const green = Math.floor(Math.random()*256);
    const newColor = `rgb(${green}, ${ blue}, ${red})`;
    li.style.color=newColor;
    })
    
}
}
renderSkills();
}else{
        document.querySelector("#h1").textContent="you have many skills";
    }
