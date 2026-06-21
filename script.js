const numberButtons = document.getElementById("button-function"); 
const screen = document.getElementById("calculator-screen"); 

numberButtons.onclick = (event) => { 
  event.preventDefault(); 

  if (event.target.tagName === 'BUTTON') { 
    const buttonValue = event.target.innerText; 
    console.log("Button Clicked:", buttonValue); 

    if (buttonValue === '=') { 
      try { 
        screen.value = eval(screen.value); 
      } 
      catch (error) { 
        screen.value = "Error"; 
      } 
    } 
    else if (buttonValue.toLowerCase() === 'c') {
      console.log("Clear action skipped in container listener");
      screen.value = "";
    }
    else { 
      screen.value += buttonValue; 
    } 
  } 
};
