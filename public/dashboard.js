window.addEventListener('load', () => {
    const elements = {
        userDisplay: document.getElementById('userDisplay'),
        logoutBtn: document.getElementById('logoutBtn'),
        cityInput: document.getElementById('cityInput'),
        addCityBtn: document.getElementById('addCityBtn'),
        weatherContainer: document.getElementById('weatherContainer'),
        visualizer: document.getElementById('weather-visualizer'),
        weatherBg: document.getElementById('weatherBg'),
        weatherParticles: document.getElementById('weatherParticles'),
        visContent: document.getElementById('visualizerContent'),
        visPlaceholder: document.getElementById('visualizerPlaceholder'),
        visCity: document.getElementById('visCity'),
        visCountry: document.getElementById('visCountry'),
        visTemp: document.getElementById('visTemp'),
        visIcon: document.getElementById('visIcon'),
        visDesc: document.getElementById('visDesc'),
        visFeelsLike: document.getElementById('visFeelsLike'),
        visHumidity: document.getElementById('visHumidity'),
        visWind: document.getElementById('visWind'),
        visPressure: document.getElementById('visPressure')
    };
    let currentUser = null;
    let weatherCache = [];
    async function checkAuth() {
        try {
            const res = await fetch('/profile'); // Changed from /auth/user which didn't exist
            if (res.ok) {
                const data = await res.json();
                currentUser = data.user;
                elements.userDisplay.textContent = `Hello, ${currentUser.username}`;
                loadWeather(); // Load weather after auth
            } else {
                console.error('Auth check failed: Status ' + res.status);
                if (res.status === 401 || res.status === 403) {
                    window.location.href = '/';
                }
            }
        } catch (err) {
            console.error('Auth check error:', err);
        }
    }
    elements.logoutBtn.addEventListener('click', async () => {
        try {
            await fetch('/logout', { method: 'POST' });
            window.location.href = '/';
        } catch (err) {
            console.error('Logout failed:', err);
        }
    });
    async function loadWeather() {
        try {
            elements.weatherContainer.innerHTML = '<div style="text-align: center; color: var(--text-muted);">Loading...</div>';
            const res = await fetch('/weather');
            if (!res.ok) throw new Error('Failed to fetch weather');
            weatherCache = await res.json();
            renderWeatherList();
            if (weatherCache.length > 0) {
                if (elements.visContent.style.display === 'none') {
                    renderVisualizer(weatherCache[0]);
                }
            } else {
                showPlaceholder();
            }
        } catch (err) {
            console.error('Error loading weather:', err);
            elements.weatherContainer.innerHTML = '<div style="text-align: center; color: #ef4444;">Error loading weather data</div>';
        }
    }
    async function addCity() {
        const city = elements.cityInput.value.trim();
        if (!city) return;
        const originalText = elements.addCityBtn.textContent;
        elements.addCityBtn.textContent = '...';
        elements.addCityBtn.disabled = true;
        try {
            const res = await fetch('/weather', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ city })
            });
            const data = await res.json();
            if (res.ok) {
                elements.cityInput.value = '';
                await loadWeather(); // Reload list
                const newCityData = weatherCache.find(w => w.city.toLowerCase() === city.toLowerCase());
                if (newCityData) renderVisualizer(newCityData);
            } else {
                alert(data.message || 'Error adding city');
            }
        } catch (err) {
            console.error('Error adding city:', err);
            alert('Failed to add city');
        } finally {
            elements.addCityBtn.textContent = originalText;
            elements.addCityBtn.disabled = false;
        }
    }
    window.deleteCity = async (city, event) => {
        event.stopPropagation(); // Prevent card click
        if (!confirm(`Remove ${city}?`)) return;
        try {
            const res = await fetch(`/weather/${city}`, { method: 'DELETE' });
            if (res.ok) {
                loadWeather();
                if (elements.visCity.textContent === city) {
                    showPlaceholder();
                }
            } else {
                alert('Failed to remove city');
            }
        } catch (err) {
            console.error('Error removing city:', err);
        }
    };
    function renderWeatherList() {
        elements.weatherContainer.innerHTML = '';
        if (weatherCache.length === 0) {
            elements.weatherContainer.innerHTML = '<div style="text-align: center; color: var(--text-muted);">No cities added. Add one above!</div>';
            return;
        }
        weatherCache.forEach(data => {
            const card = document.createElement('div');
            card.className = 'glass-card weather-card';
            card.style.padding = '1rem';
            card.style.display = 'flex';
            card.style.justifyContent = 'space-between';
            card.style.alignItems = 'center';
            card.onclick = () => renderVisualizer(data);
            card.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <img src="https://openweathermap.org/img/wn/${data.icon}.png" alt="${data.description}" style="width: 50px; height: 50px;">
                    <div>
                        <h3 style="margin: 0; font-size: 1.1rem;">${data.city}</h3>
                        <span style="font-size: 0.85rem; color: var(--text-muted);">${Math.round(data.temperature)}°C, ${data.description}</span>
                    </div>
                </div>
                <button onclick="deleteCity('${data.city}', event)" class="delete-btn" title="Remove City">×</button>
            `;
            elements.weatherContainer.appendChild(card);
        });
    }
    function renderVisualizer(data) {
        elements.visPlaceholder.style.display = 'none';
        elements.visContent.style.display = 'flex';
        elements.visCity.textContent = data.city;
        elements.visCountry.textContent = data.country;
        elements.visTemp.textContent = `${Math.round(data.temperature)}°`;
        elements.visIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
        elements.visDesc.textContent = data.description;
        elements.visFeelsLike.textContent = `${Math.round(data.feels_like)}°`;
        elements.visHumidity.textContent = `${data.humidity}%`;
        elements.visWind.textContent = `${data.wind_speed} m/s`;
        elements.visPressure.textContent = `${data.pressure} hPa`;
        updateVisualTheme(data.icon);
    }
    function showPlaceholder() {
        elements.visContent.style.display = 'none';
        elements.visPlaceholder.style.display = 'block';
        resetVisualEffects();
        elements.weatherBg.className = 'weather-bg'; // reset to default
    }
    function updateVisualTheme(iconCode) {
        let state = 'clear';
        const code = iconCode.substring(0, 2);
        switch (code) {
            case '01': state = 'clear'; break;
            case '02':
            case '03':
            case '04': state = 'clouds'; break;
            case '09':
            case '10': state = 'rain'; break;
            case '11': state = 'thunderstorm'; break;
            case '13': state = 'snow'; break;
            case '50': state = 'mist'; break;
            default: state = 'clear';
        }
        elements.weatherBg.className = `weather-bg ${state}`;
        createParticles(state);
    }
    function resetVisualEffects() {
        elements.weatherParticles.innerHTML = '';
    }
    function createParticles(state) {
        resetVisualEffects();
        const container = elements.weatherParticles;
        const particleCount = 50;
        if (state === 'rain' || state === 'thunderstorm') {
            for (let i = 0; i < particleCount; i++) {
                const p = document.createElement('div');
                p.className = 'rain-particle';
                p.style.left = `${Math.random() * 100}%`;
                p.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
                p.style.animationDelay = `${Math.random() * 2}s`;
                container.appendChild(p);
            }
        } else if (state === 'snow') {
            for (let i = 0; i < particleCount; i++) {
                const p = document.createElement('div');
                p.className = 'snow-particle';
                p.style.left = `${Math.random() * 100}%`;
                p.style.width = `${Math.random() * 5 + 2}px`;
                p.style.height = p.style.width;
                p.style.animationDuration = `${3 + Math.random() * 2}s`;
                p.style.animationDelay = `${Math.random() * 5}s`;
                container.appendChild(p);
            }
        } else if (state === 'clouds' || state === 'mist') {
            for (let i = 0; i < 20; i++) {
                const p = document.createElement('div');
                p.className = 'cloud-particle';
                p.style.left = `${Math.random() * 100}%`;
                p.style.top = `${Math.random() * 50}%`;
                p.style.width = `${50 + Math.random() * 100}px`;
                p.style.height = `${50 + Math.random() * 100}px`;
                p.style.animationDuration = `${10 + Math.random() * 20}s`;
                container.appendChild(p);
            }
        }
    }
    elements.addCityBtn.addEventListener('click', addCity);
    elements.cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addCity();
    });
    checkAuth();
});
