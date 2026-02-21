//https://api.openweathermap.org/data/2.5/weather?q=Lucknow&appid=b4fffe294ce8269c6988116da2ab94ea
const text = document.querySelector("#text");
const temp = document.querySelector("#temp");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const city = document.querySelector("#city");

async function search() {
  if (text.value=="") {
    alert("Enter City Name");
    return;
  }
  try {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text.value}&appid=b4fffe294ce8269c6988116da2ab94ea&units=metric`;
    let res = await fetch(url);
    let data = await res.json();
    console.log(data)
    city.innerHTML=data.name;
    temp.innerHTML=data.main.temp+"°C";
    humidity.innerHTML=data.main.humidity+"%";
    wind.innerHTML=data.wind.speed+"Km/h";
    
  }
    catch {
    alert("Enter Valide name");
  }
}
