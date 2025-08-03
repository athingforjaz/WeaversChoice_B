let pickLength = 18
let picksPerInch = 10
let projectLength = 20

  fetch('http://localhost:5001/weft-calc', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ 
    pickLength: pickLength, 
    picksPerInch: picksPerInch,
    projectLength: projectLength
   })
})
  .then(response => {
    if (!response.ok) {
      console.error(`HTTP error: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    // Do whatever you want with the data - you can assign it to a var, log it, etc.
    console.log(data);

    console.log(`Behold the data!`, data)
  })
  .catch(error => console.error('Error submitting data:', error));