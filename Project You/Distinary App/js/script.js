const text=document.querySelector("#text");
const Definition= document.querySelector("#Diff");


 async function search(){
  if(text.value==""){
   window.alert("Plese Enter Something");
   
   return;
  }
  try {
    let url = `https://api.dictionaryapi.dev/api/v2/entries/en/${text.value}`;
    let res = await fetch(url);
    let data = await res.json();
    //console.log(data)
   Definition.value = data[0].meanings[0].definitions[0].definition;
   
  }
    catch (error){
    alert("Enter Valide name");
    console.error();
    
  }
}
async function ReadMore(){
      let url = `https://api.dictionaryapi.dev/api/v2/entries/en/${text.value}`;
  let res = await fetch(url);
    let data = await res.json();
   
      if (data[0].sourceUrls) {
        window.open(data[0].sourceUrls[0], "_blank");
      } else {
        alert("No source URL available.");
      }
    

    }
  function speek()
  {
    const Speech = new SpeechSynthesisUtterance(Definition.value);


Speech.lang = "hi-IN";
Speech.volume = 1;
Speech.rate = 0.8;
Speech.pitch = 1;
if(!Definition.value){
alert("Plese Enter Something...");
}else{
window.speechSynthesis.speak(Speech);
  
  }
  }

