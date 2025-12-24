const apiKey = "5c32aa19fcbbff7ffe406db4a9136abd";

function getWeather() {
    const city = document.getElementById("city").value;
    const error = document.getElementById("error");

    if (city === "") {
        error.innerText = "Please enter a city name";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            if (data.cod !== 200) {
                error.innerText = "City not found";
                return;
            }

            error.innerText = "";

            document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("desc").innerText = data.weather[0].description;
            document.getElementById("wind").innerText = data.wind.speed + " m/s";
            document.getElementById("humidity").innerText = data.main.humidity + "%";

            document.getElementById("icon").src =
                `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        })
        .catch(() => {
            error.innerText = "Error fetching weather";
        });
}
