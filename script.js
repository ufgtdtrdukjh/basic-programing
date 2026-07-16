document.getElementById("changeTextBtn").onclick = function(){

    document.getElementById("display-text").innerHTML =
    "JavaScript barachuun nama gammachiisa!";

};


document.getElementById("changeColorBtn").onclick = function(){

    let colors=[
        "red",
        "blue",
        "green",
        "orange",
        "purple"
    ];

    let color =
    colors[Math.floor(Math.random()*colors.length)];

    document.getElementById("color-box")
    .style.backgroundColor=color;

};



document.getElementById("changeFontBtn").onclick = function(){

    document.getElementById("display-text")
    .style.fontFamily="Georgia";

};



document.getElementById("showInfoBtn").onclick = function(){

    document.getElementById("display-text")
    .style.fontSize="35px";

};



document.getElementById("updateInfoBtn").onclick=function(){

    let name =
    document.getElementById("name-input").value;


    let age =
    document.getElementById("age-input").value;


    document.getElementById("user-info").innerHTML =
    "Maqaa: <b>"+name+"</b><br>Umrii: <b>"+age+"</b>";

};



document.getElementById("welcome-message").onclick=function(){

    alert("Baga Nagaan Dhuftan! 👋");

};