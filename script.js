window.onload = function (){
    const result = document.getElementById("result");

    fetch("http://192.168.8.187:8080/package")
      .then(response => {
        if(!response.ok) {
            result.innnerHTML = "Error: " + response.status;
        }
        return response.json();
      })
      .then(data => {
        result.innderHTML = "";
        data.forEach(element => {
            result.innerHTML += `<li>${element.rating}</li>`;
        }); 
      })
       .catch(error => {
            result.innerHTML = "Error: " + error;
        }); 

}


// window.onload = function () {
//     const result = document.getElementById("result");

//     fetch("http://192.168.8.187:8080/package/1")
//         .then(response => {
//             if (!response.ok) {
//                 result.innerHTML = "Error: " + response.status;
//                 return;
//             }
//             return response.json();
//         })
//         .then(data => {
//             result.innerHTML = `<li>${data.rating}</li>`;
//         })
//         .catch(error => {
//             result.innerHTML = "Error: " + error;
//         });
// }
