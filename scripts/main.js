
const myImage = document.querySelector("img")

myImage.onclick = () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "testimg/test.gif"){
        myImage.setAttribute("src", "testimg/test2.gif");
    } else {
        myImage.setAttribute("src", "testimg/test.gif")
    }
};

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
    const myName = prompt("Pleasse enter your name");
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
    
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mozilla is cool, ${storedName}`;
}


myButton.onclick = function () {
  setUserName();
};