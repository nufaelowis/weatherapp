// weather_code بيانات ال 
// wether_code بيانات تضم الايقونات والوصف  وقيم ال 

 const weather_codes = {
     0: {
          name: "Clear Sky",
          icons:  "assets/clear.svg",      
     },
     1: {
          name: "Mainly Clear",
          icons: "assets/clear.svg",      
          
     },
     2: {
          name: "Partly Cloudy",
          icons: "assets/partly-cloudy.svg",   
     },
     3: {
          name: "Overcast",
          icons: "assets/overcast.svg",         
     },
     45: {
          name: "Fog",
          icons: "assets/fog.svg",
     },
     48: {
          name: "Rime Fog",
          icons: "assets/rime-fog.svg",
     },
     51: {
          name: "Light Drizzle",
          icons:  "assets/light-drizzle.svg",
     },
     53: {
          name: "Moderate Drizzle",
          icons:"assets/drizzle.svg",
          
     },
     55: {
          name: "Heavy Drizzle",
          icons: "assets/heavy-drizzle.svg",
     },
     56: {
          name: "Light Freezing Drizzle",
          icons: "assets/drizzle.svg",
     },
     57: {
          name: "Dense Freezing Drizzle",
          icons:"assets/heavy-drizzle.svg",
     },
     61: {
          name: "Slight Rain",
          icons:"assets/slight-rain.svg", 
     },
     63: {
          name: "Moderate Rain",
          icons:"assets/rain.svg",  
     },
     65: {
          name: "Heavy Rain",
          icons: "assets/heavy-rain.svg",
     },
     66: {
          name: "Light Freezing Rain",
          icons: "assets/rain.svg",
     },
     67: {
          name: "Heavy Freezing Rain",
          icons: "assets/heavy-rain.svg",       
     },
     71: {
          name: "Slight snowfall",
          icons:  "assets/light-snow.svg",
     },
     73: {
          name: "Moderate snowfall",
          icons: "assets/snow.svg",        
     },
     75: {
          name: "Heavy snowfall",
          icons: "assets/heavy-snow.svg"
     },
     77: {
          name: "Snow Grains",
          icons: "assets/snow-grains.svg",  
     },
     80: {
          name: "Slight Rain Showers",
          icons:  "assets/slight-rain-showers.svg",
     },
     81: 
     {
          name: "Moderate Rain Showers",
          icons: "assets/rain-showers.svg",
     },
     82: {
          name: "Violent Rain Showers",
          icons: "assets/heavy-rain-showers.svg",   
     },
     85: {
          name: "Light Snow Showers",
          icons:"assets/light-snow-showers.svg",
     },
     86: {
          name: "Heavy Snow Showers",
          icons: 
           "assets/heavy-snow-showers.svg",     
     },
     95: {
          name: "Thunderstorm",
          icons: 
           "assets/thunderstorm.svg"
     },
     96: {
          name: "Slight Hailstorm",
          icons:"assets/hail.svg",
     },
     99: {
          name: "Heavy Hailstorm",
          icons: "assets/heavy-hail.svg",
     },
};
// تهيئة
const search =document.getElementById('search')
const state =document.querySelector('.state')
const savecityes=document.querySelector('.savecityes')
const title =document.getElementById('title')
const tempr=document.getElementById('tempr')
const description=document.getElementById('description')
const wind_speed =document.getElementById('wind_speed')
const  cityname=document.getElementById('input')
const containerimg= document.getElementById('containerimg')
const loading =document.getElementById('loading')
const coordinates=document.getElementById('coordinates')
const tran =document.getElementById('tran')
let desc=false;
const error =document.getElementById('error')
error.style.display="none"

let load=false
//دالة التحميل 
function lloading()
{
 if(load)
     {
    
          loading.classList.add('loading')
          loading.innerText="...loading wait"
              loading.style.display="flex"
     }
 else {
          
            loading.classList.remove('loading')
            loading.style.display="none"
           
 
      }
     
    
}


    //دتاة لجلب احداثيات المدينة

        async function checkweather(city)
  {
       

       try {
            load=true
       lloading()
        
     
       const respons = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=ar`)
    
       let data = await respons.json();
      // ارجاع الاحداثيات واسم المدينة
       return{
              lat:data.results[0].latitude,
              long:data.results[0].longitude,
             name:data.results[0].name
           }
       } catch (er) {
          error.innerText=" the name of city incorrect"
          error.style.display="block"
              load=false
             lloading()

       } 
 

   
  }
//دالة لجلب بيانات الطقس بنائا على الاحداثيات
       async function ccheckweather(city)

     {
     try {

    //جلب القيم كم دالة جلب احداثيات المدينة
     const {lat,long,name}= await checkweather(city)

     const respons = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min`)

     let data = await respons.json();
     // تعبئة البيانات لكي تظهر للمستخدم
     title.innerText=name
     coordinates.textContent=lat + " " +  long  
     tempr.innerText=data.current.temperature_2m + "°C"
     desc=true
       wind_speed.innerText=data.current.wind_speed_10m + "km/h"
         error.innerText=""
      savecity(name)
   renderSavedCities() 
 
   load=false
         lloading()  

   // weather_code حلقة لكي ابحث عن قيمة ال  
  // التي بنائا عليها يتم عرض الوصف والايقونة
     for(let i=0;i<=100; i++)
     {
        if(data.current.weather_code==i)
        {
            description.innerText=weather_codes[i].name
            state.src=weather_codes[i].icons
        }
       
     } 
     
        } catch (error) {
            load=false
         lloading()  
          error.innerText=error
          console.log(error)
     }

     
}
// دالة عند الضغط على زر البحث
search.addEventListener('click',()=>
{

    if(cityname.value=="")
    {
      error.innerText="you need to write a city name"
       error.style.display="block"
    }
    else{

    checkweather(cityname.value);

  
        ccheckweather(cityname.value);
        cityname.value=""


  
}

})

//localstorage اضافة المدن الى  

function savecity(city)
{ 
     
     const name =city.trim()
     if(!name) return;
     let cities=JSON.parse(localStorage.getItem("recentcities")) || []

    cities=cities.filter(c => c.toLowerCase() !==name.toLowerCase());
   
       
     cities.unshift(name)

cities=cities.slice(0,5);


     localStorage.setItem("recentcities",JSON.stringify(cities))
         

}
// دالة ترجع المدن المحفوظة
function getSavedCities()
     {

         return JSON.parse(localStorage.getItem("recentcities")) || []
         
     }
     //عرض المدن للمستحدو
function renderSavedCities() {
  const container = document.getElementById("recent");
  container.innerHTML = ""; // امسح الموجود

  const cities = getSavedCities(); // نقرأ من localStorage

  cities.forEach(city => {
    const btn = document.createElement("button");
    btn.textContent = city;
    //btn.style.margin = "5px";
btn.classList.add('btn')
    // لما المستخدم يكبس الزر، مثلاً نعرض الطقس
    btn.onclick = () => {
      state.textContent =

             checkweather(city)
             ccheckweather(city)
          
    };

    container.appendChild(btn);
  });
}

// خلي المدن تظهر مباشرة عند فتح الصفحة
 document.addEventListener("DOMContentLoaded", renderSavedCities);
// °C و  °F  التحويل بين 
tran.addEventListener('click',()=>
{

 if(tempr.innerText.split("").includes('C'))
 {
     const tem =  tempr.innerText.slice(0,-2)
     console.log(tem)
  const newvalue= ((1.8*Number(tem) )+32).toFixed(2) 
     tempr.innerText= (newvalue )+ "°F"
desc=false
 }

 else if(tempr.innerText.split("").includes('F')){
          const temm =  tempr.innerText.slice(0,-2)
          console.log(temm)
  const newvaluee= ( (Number(temm) -32)/1.8).toFixed(2)
     tempr.innerText= (newvaluee )+ "°C"
 }
 
 


     
})


