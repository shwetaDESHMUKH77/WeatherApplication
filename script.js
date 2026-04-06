async function getWeather() {
    let city = document.getElementById("city").value;

    if (!city) {
        alert("Enter city name");
        return;
    }

    let apiKey = "8648605bddcf1867b6697e714d2e3dd6";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);
    let data = await response.json();

    if (data.cod == 200) {
        let icon = data.weather[0].icon;

        document.getElementById("result").innerHTML = `
            <div class="weather-box">
                <h2>${data.name}</h2>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
                <div class="temp">${data.main.temp}°C</div>
                <p>${data.weather[0].description}</p>

                <div class="details">
                    <span>💧 ${data.main.humidity}%</span>
                    <span>🌬️ ${data.wind.speed} km/h</span>
                </div>
            </div>
        `;
    } else {
        document.getElementById("result").innerHTML = "❌ City not found";
    }
}