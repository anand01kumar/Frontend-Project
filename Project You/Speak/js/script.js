function speak() {
    // Get the text from the textarea
    const text = document.getElementById('input').value;
    if(text==""){
      alert("Plese Enter text");
      return;
    }
    
    // Create a new SpeechSynthesisUtterance object
    const Speech = new SpeechSynthesisUtterance(text);
    
    // Optional: Configure the speech properties
    Speech.lang= "hi-IN"; //language
    utterance.volume = 1; //0-1
    utterance.rate = 0.8; //0.1-10
    utterance.pitch = 1; //0-2
    
    // Use the speech synthesis  to speak the text
    window.speechSynthesis.speak(Speech);
}