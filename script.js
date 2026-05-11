// ==========================================
// Arrow Function
// ==========================================

const displayMessage = (msg) => {

  console.log(msg);

};

displayMessage("Weather App Started");


// ==========================================
// Callback Function
// ==========================================

function processCity(city, callback) {

  callback(city);

}

processCity("Hyderabad", (city) => {

  console.log("Processing City : " + city);

});


// ==========================================
// Promise Example
// ==========================================

const checkInternet = new Promise(

  (resolve, reject) => {

    let connected = true;

    if (connected)

      resolve("Internet Connected");

    else

      reject("No Internet");

  }

);

checkInternet
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));


// ==========================================
// Async / Await + Fetch API
// ==========================================

async function fetchWeather() {

  let city =
    document.getElementById("city").value;

  try {

    const response = await fetch(

      `https://wttr.in/${city}?format=j1`

    );

    const data = await response.json();

    let temp =
      Number(
        data.current_condition[0].temp_C
      );

    let wind =
      data.current_condition[0].windspeedKmph;

    document.getElementById("temp")
      .innerHTML =
      "Temperature : " + temp + " °C";

    document.getElementById("wind")
      .innerHTML =
      "Wind : " + wind + " km/h";

    createChart(temp);

  }

  catch(error) {

    alert("Error Fetching Weather");

  }

}


// ==========================================
// Chart.js Graph
// ==========================================

function createChart(temp) {

  const ctx =
    document.getElementById("weatherChart");

  new Chart(ctx, {

    type: "line",

    data: {

      labels: [
        "Morning",
        "Afternoon",
        "Evening",
        "Night"
      ],

      datasets: [

        {
          label: "Temperature",

          data: [
            temp - 2,
            temp,
            temp - 1,
            temp - 3
          ],

          borderWidth: 2
        }

      ]

    }

  });

}