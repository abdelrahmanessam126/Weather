



// Weather API key
const apiKey = "f2b69a00085641a2a8c130909250511";
const searchInput = document.getElementById("searchInput");
const rowData = document.getElementById("rowData");

// جلب الطقس
async function getWeather(city = "Cairo") {
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`
    );
    const data = await res.json();

    if (data.error) {
      Swal.fire({
        icon: "error",
        title: "City not found",
        text: "Please try another city name",
      });
      searchInput.value='';
      return;
    }

    displayWeather(data);
  } catch (error) {
    console.error(error);
    Swal.fire({
      icon: "error",
      title: "Oops!",
      text: "Something went wrong. Please try again.",
    });
    searchInput.value='';
  }
}

// عرض الطقس في الكروت
function displayWeather(data) {
  const forecast = data.forecast.forecastday;
  let cartona = "";

  for (let i = 0; i < forecast.length; i++) {
    const day = forecast[i];
    const date = new Date(day.date);
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    const formattedDate = date.toLocaleDateString("en-GB");

    cartona += `
      <div class="col-md-4">
        <div class="card text-center shadow">
          <div class="card-header">${dayName}- ${formattedDate}</div>
          <div class="card-body">
            <h5 class="card-title pb-3">${data.location.name}, ${data.location.country}</h5>
            <img src="https:${day.day.condition.icon}" alt="icon">
            <h2 class="card-text p-3">${day.day.avgtemp_c}°C</h2>
            <p class="m-0 custom p-3">${day.day.condition.text}</p>
            <p class="m-0">Max: ${day.day.maxtemp_c}°C | Min: ${day.day.mintemp_c}°C</p>
          </div>
        </div>
      </div>
    `;
  }

  rowData.innerHTML = cartona;
}


searchInput.addEventListener("keyup", function () {
  const city = searchInput.value.trim();
  if (city.length >= 3) {
    getWeather(city);
  }
});

getWeather("Cairo");

