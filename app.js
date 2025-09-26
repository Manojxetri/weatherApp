//for the search elemnt
const apiId = 'f9dba069e41256f36ee5ff6c9f843957';
const url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;
let cityName=" ";

let search=document.querySelector(".text");
let btn=document.querySelector(".buton");

let images=document.querySelector(".photo");


async function checkWheather(cityName) {
    const respnose=await fetch(url+cityName+`&appid=${apiId}`);
    if(respnose.status === 404){
        alert("enter a correct location")
    }
    else{
    let data=await respnose.json();
   
    let city=document.querySelector(".city").innerHTML=data.name;
    let temp=document.querySelector(".temp").innerHTML=data.main.temp+"°C";
    let humidity=document.querySelector(".humi").innerHTML=data.main.humidity+"%";
    let wind=document.querySelector(".wind-speed").innerHTML=data.wind.speed+"km/h";

   
    if(data.weather[0].main === "Clouds"){
        images.src="clouds.png";
    }
    else if(data.weather[0].main === "Clear"){
        images.src="clear.png"
    }
    else if(data.weather[0].main === "Drizzle"){
        images.src="drizzle.png"
    }
    else if(data.weather[0].main === "Fog"){
        images.src="mist.png"
    }
    else if(data.weather[0].main === "Rain"){
        images.src="rain.png"
    }
    else if(data.weather[0].main === "Snow"){
        images.src="snow.png"
    }
    }  
}

btn.addEventListener("click",()=>{
    checkWheather(search.value);
})

search.addEventListener("keydown",(event)=>{
    if(event.key === "Enter"){
        checkWheather(search.value);
    }
})
checkWheather(cityName);