// Weather App JavaScript
class WeatherApp {
    constructor() {
        this.apiKey = 'YOUR_API_KEY_HERE'; // You'll need to get this from OpenWeatherMap
        this.baseURL = 'https://api.openweathermap.org/data/2.5';
        this.init();
    }

    init() {
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.weatherContainer = document.getElementById('weatherContainer');
        this.loading = document.getElementById('loading');
        this.error = document.getElementById('error');

        this.bindEvents();
        this.updateDate();
        
        // Load default city (optional)
        this.loadDefaultWeather();
    }

    bindEvents() {
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
        this.cityInput.addEventListener('input', (e) => this.handleInput(e));
    }

    async handleSearch() {
        const city = this.cityInput.value.trim();
        if (!city) return;

        this.showLoading();
        try {
            await this.getWeatherData(city);
        } catch (error) {
            this.showError();
        }
    }

    handleInput(e) {
        // You can add city suggestions here if needed
        // For now, we'll keep it simple
    }

    async getWeatherData(city) {
        try {
            // For demo purposes, we'll use mock data
            // In a real app, you'd make API calls here
            const mockCurrentWeather = this.getMockCurrentWeather(city);
            const mockForecast = this.getMockForecast();

            this.displayCurrentWeather(mockCurrentWeather);
            this.displayForecast(mockForecast);
            this.hideLoading();
            this.showWeather();
        } catch (error) {
            this.showError();
        }
    }

    getMockCurrentWeather(city) {
        const conditions = ['sunny', 'cloudy', 'rainy', 'partly-cloudy'];
        const condition = conditions[Math.floor(Math.random() * conditions.length)];
        
        return {
            name: city,
            country: 'Demo',
            temp: Math.floor(Math.random() * 30) + 5,
            condition: condition,
            humidity: Math.floor(Math.random() * 40) + 40,
            windSpeed: Math.floor(Math.random() * 20) + 5,
            visibility: Math.floor(Math.random() * 10) + 5,
            feelsLike: Math.floor(Math.random() * 30) + 5
        };
    }

    getMockForecast() {
        const days = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday'];
        const conditions = ['sunny', 'cloudy', 'rainy', 'partly-cloudy', 'stormy'];
        const descriptions = ['Clear sky', 'Partly cloudy', 'Light rain', 'Overcast', 'Thunderstorm'];
        
        return days.map((day, index) => ({
            day: day,
            condition: conditions[Math.floor(Math.random() * conditions.length)],
            high: Math.floor(Math.random() * 15) + 20,
            low: Math.floor(Math.random() * 10) + 10,
            description: descriptions[Math.floor(Math.random() * descriptions.length)]
        }));
    }

    displayCurrentWeather(data) {
        document.getElementById('cityName').textContent = `${data.name}, ${data.country}`;
        document.getElementById('temp').textContent = `${data.temp}°C`;
        document.getElementById('humidity').textContent = `${data.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.windSpeed} km/h`;
        document.getElementById('visibility').textContent = `${data.visibility} km`;
        document.getElementById('feelsLike').textContent = `${data.feelsLike}°C`;
        
        // Update weather icon
        const iconElement = document.getElementById('weatherIcon');
        iconElement.className = this.getWeatherIcon(data.condition);
    }

    displayForecast(forecastData) {
        const forecastGrid = document.getElementById('forecastGrid');
        forecastGrid.innerHTML = '';

        forecastData.forEach(day => {
            const forecastCard = document.createElement('div');
            forecastCard.className = 'forecast-card';
            
            forecastCard.innerHTML = `
                <div class="forecast-day">${day.day}</div>
                <div class="forecast-icon">
                    <i class="${this.getWeatherIcon(day.condition)}"></i>
                </div>
                <div class="forecast-temps">
                    <span class="forecast-high">${day.high}°</span>
                    <span class="forecast-low">${day.low}°</span>
                </div>
                <div class="forecast-desc">${day.description}</div>
            `;
            
            forecastGrid.appendChild(forecastCard);
        });
    }

    getWeatherIcon(condition) {
        const icons = {
            'sunny': 'fas fa-sun',
            'cloudy': 'fas fa-cloud',
            'rainy': 'fas fa-cloud-rain',
            'partly-cloudy': 'fas fa-cloud-sun',
            'stormy': 'fas fa-bolt',
            'snowy': 'fas fa-snowflake',
            'foggy': 'fas fa-smog'
        };
        return icons[condition] || 'fas fa-question';
    }

    updateDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
    }

    showLoading() {
        this.loading.classList.add('show');
        this.weatherContainer.classList.remove('show');
        this.error.classList.remove('show');
    }

    hideLoading() {
        this.loading.classList.remove('show');
    }

    showWeather() {
        this.weatherContainer.classList.add('show');
        this.error.classList.remove('show');
    }

    showError() {
        this.error.classList.add('show');
        this.weatherContainer.classList.remove('show');
        this.hideLoading();
    }

    loadDefaultWeather() {
        // Load weather for a default city on page load
        setTimeout(() => {
            this.cityInput.value = 'London';
            this.handleSearch();
        }, 1000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add click effect to search button
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });

    // Add focus effect to input
    const cityInput = document.getElementById('cityInput');
    cityInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateY(-2px)';
    });
    
    cityInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateY(0)';
    });
});

// Real API Integration Instructions (for when you get an API key):
/*
To use real weather data:

1. Sign up at https://openweathermap.org/api
2. Get your free API key
3. Replace 'YOUR_API_KEY_HERE' with your actual API key
4. Replace the mock functions with real API calls:

async getWeatherData(city) {
    const currentWeatherURL = `${this.baseURL}/weather?q=${city}&appid=${this.apiKey}&units=metric`;
    const forecastURL = `${this.baseURL}/forecast?q=${city}&appid=${this.apiKey}&units=metric`;
    
    const [currentResponse, forecastResponse] = await Promise.all([
        fetch(currentWeatherURL),
        fetch(forecastURL)
    ]);
    
    if (!currentResponse.ok || !forecastResponse.ok) {
        throw new Error('Weather data not found');
    }
    
    const currentData = await currentResponse.json();
    const forecastData = await forecastResponse.json();
    
    this.displayCurrentWeather(this.formatCurrentWeather(currentData));
    this.displayForecast(this.formatForecastData(forecastData));
    this.hideLoading();
    this.showWeather();
}
*/