// DOM Elements
        const cityInput = document.getElementById('city-input');
        const searchBtn = document.getElementById('search-btn');
        const cityName = document.getElementById('city-name');
        const dateTime = document.getElementById('date-time');
        const weatherIcon = document.getElementById('weather-icon');
        const weatherDescription = document.getElementById('weather-description');
        const temperature = document.getElementById('temperature');
        const humidity = document.getElementById('humidity');
        const wind = document.getElementById('wind');
        const feelsLike = document.getElementById('feels-like');
        const pressure = document.getElementById('pressure');
        const forecastCards = document.getElementById('forecast-cards');
        const errorMessage = document.getElementById('error-message');
        const loading = document.getElementById('loading');
        const unitToggle = document.getElementById('unit-toggle');
        const favoriteBtn = document.getElementById('favorite-btn');
        const suggestions = document.getElementById('suggestions');
        const aiRecommendation = document.getElementById('ai-recommendation');
        const aiText = document.getElementById('ai-text');
        
        // New feature elements
        const featureTabs = document.querySelectorAll('.feature-tab');
        const featureContents = document.querySelectorAll('.feature-content');
        const foodTitle = document.getElementById('food-title');
        const foodDescription = document.getElementById('food-description');
        const studentTipTitle = document.getElementById('student-tip-title');
        const studentTipDescription = document.getElementById('student-tip-description');
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        const taskCheckboxes = document.querySelectorAll('.lifecycle-checkbox input');
        
        // Weather effect elements
        const rainEffect = document.getElementById('rain-effect');
        const snowEffect = document.getElementById('snow-effect');
        const cloudsEffect = document.getElementById('clouds-effect');
        const sunnyEffect = document.getElementById('sunny-effect');
        
        // API Configuration
        const apiKey = '207c03cd4c7a4963b4965214251009';
        let currentUnit = 'c';
        let favoriteCities = JSON.parse(localStorage.getItem('favoriteCities')) || [];
        
        // Update date and time
        function updateDateTime() {
            const now = new Date();
            const options = { weekday: 'long', hour: 'numeric', minute: 'numeric' };
            dateTime.textContent = now.toLocaleDateString('en-US', options);
        }
        
        // Create weather effects
        function createWeatherEffect(condition) {
            // Hide all effects first
            rainEffect.style.display = 'none';
            snowEffect.style.display = 'none';
            cloudsEffect.style.display = 'none';
            sunnyEffect.style.display = 'none';
            
            // Clear previous effects
            rainEffect.innerHTML = '';
            snowEffect.innerHTML = '';
            cloudsEffect.innerHTML = '';
            sunnyEffect.innerHTML = '';
            
            // Create new effects based on condition
            if (condition.includes('rain') || condition.includes('drizzle')) {
                rainEffect.style.display = 'block';
                for (let i = 0; i < 100; i++) {
                    const drop = document.createElement('div');
                    drop.className = 'drop';
                    drop.style.left = `${Math.random() * 100}%`;
                    drop.style.animationDuration = `${Math.random() * 1 + 0.5}s`;
                    drop.style.animationDelay = `${Math.random() * 2}s`;
                    drop.style.opacity = Math.random();
                    rainEffect.appendChild(drop);
                }
            } else if (condition.includes('snow')) {
                snowEffect.style.display = 'block';
                for (let i = 0; i < 75; i++) {
                    const snowflake = document.createElement('div');
                    snowflake.className = 'snowflake';
                    snowflake.style.left = `${Math.random() * 100}%`;
                    snowflake.style.width = `${Math.random() * 5 + 3}px`;
                    snowflake.style.height = snowflake.style.width;
                    snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`;
                    snowflake.style.animationDelay = `${Math.random() * 5}s`;
                    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
                    snowEffect.appendChild(snowflake);
                }
            } else if (condition.includes('cloud') || condition.includes('overcast')) {
                cloudsEffect.style.display = 'block';
                for (let i = 0; i < 10; i++) {
                    const cloud = document.createElement('div');
                    cloud.className = 'cloud';
                    cloud.style.top = `${Math.random() * 50}%`;
                    cloud.style.width = `${Math.random() * 100 + 50}px`;
                    cloud.style.height = `${Math.random() * 30 + 20}px`;
                    cloud.style.animationDuration = `${Math.random() * 30 + 30}s`;
                    cloud.style.animationDelay = `${Math.random() * 10}s`;
                    cloud.style.opacity = Math.random() * 0.5 + 0.2;
                    cloudsEffect.appendChild(cloud);
                }
            } else if (condition.includes('clear') || condition.includes('sunny')) {
                sunnyEffect.style.display = 'block';
                const sun = document.createElement('div');
                sun.className = 'sun';
                sunnyEffect.appendChild(sun);
                
                // Add sun rays
                for (let i = 0; i < 12; i++) {
                    const ray = document.createElement('div');
                    ray.className = 'sun-ray';
                    ray.style.width = '40px';
                    ray.style.height = '5px';
                    ray.style.top = '40px';
                    ray.style.left = '40px';
                    ray.style.transform = `rotate(${i * 30}deg) translate(45px)`;
                    ray.style.transformOrigin = 'left center';
                    sunnyEffect.appendChild(ray);
                }
            }
        }
        
        // Update background based on weather and time
        function updateBackground(weatherCondition, isDay) {
            const hour = new Date().getHours();
            const isNight = hour < 6 || hour > 18;
            
            let backgroundGradient;
            
            if (!isDay) {
                // Night time
                backgroundGradient = 'linear-gradient(135deg, #0c1445, #2c3e50)';
            } else if (weatherCondition.includes('rain')) {
                backgroundGradient = 'linear-gradient(135deg, #3a6186, #89253e)';
            } else if (weatherCondition.includes('cloud')) {
                backgroundGradient = 'linear-gradient(135deg, #4b6cb7, #182848)';
            } else if (weatherCondition.includes('clear')) {
                backgroundGradient = 'linear-gradient(135deg, #1a2980, #26d0ce)';
            } else if (weatherCondition.includes('snow')) {
                backgroundGradient = 'linear-gradient(135deg, #8e9eab, #eef2f3)';
            } else {
                // Default gradient
                backgroundGradient = 'linear-gradient(135deg, #1a2980, #26d0ce)';
            }
            
            document.body.style.background = backgroundGradient;
        }
        
        // Generate AI recommendation based on weather
        function generateAIRecommendation(condition, temp, humidity, isDay) {
            let recommendation = "";
            
            if (condition.includes('rain')) {
                recommendation = "It's raining! Perfect time to stay indoors with a good book or movie.";
            } else if (condition.includes('snow')) {
                recommendation = "Snowfall detected! Great for winter activities but drive carefully.";
            } else if (condition.includes('cloud')) {
                recommendation = "Cloudy skies. Good conditions for outdoor activities without the harsh sun.";
            } else if (condition.includes('clear') && isDay) {
                if (temp > 30) {
                    recommendation = "Hot and sunny! Stay hydrated and wear sunscreen if going outside.";
                } else if (temp > 20) {
                    recommendation = "Perfect weather! Great day for outdoor activities.";
                } else {
                    recommendation = "Sunny but cool. A light jacket would be comfortable.";
                }
            } else if (condition.includes('clear') && !isDay) {
                recommendation = "Clear night sky. Great for stargazing if you're in an area with low light pollution.";
            }
            
            // Add humidity-based advice
            if (humidity > 80) {
                recommendation += " High humidity might make it feel warmer than it actually is.";
            } else if (humidity < 30) {
                recommendation += " Low humidity - remember to stay hydrated.";
            }
            
            return recommendation;
        }
        
        // Generate food suggestion based on weather
        function generateFoodSuggestion(condition, temp) {
            let foodSuggestion = "";
            let foodTitleText = "";
            
            if (condition.includes('rain') || condition.includes('cold')) {
                foodTitleText = "Comfort Food Recommendation";
                if (temp < 10) {
                    foodSuggestion = "Hot soup or stew would be perfect! Try a hearty vegetable soup or chicken noodle to warm you up.";
                } else {
                    foodSuggestion = "A warm bowl of oatmeal or hot chocolate would be comforting on this rainy day.";
                }
            } else if (condition.includes('sunny') || condition.includes('clear')) {
                foodTitleText = "Refreshing Meal Idea";
                if (temp > 25) {
                    foodSuggestion = "A fresh salad or cold pasta would be refreshing. Don't forget to stay hydrated with plenty of water!";
                } else {
                    foodSuggestion = "A grilled sandwich or wrap would be perfect for this pleasant weather.";
                }
            } else if (condition.includes('cloud')) {
                foodTitleText = "Balanced Meal Suggestion";
                foodSuggestion = "How about a balanced meal with protein, carbs and veggies? A rice bowl with grilled chicken and steamed vegetables would be ideal.";
            } else if (condition.includes('snow')) {
                foodTitleText = "Warming Winter Food";
                foodSuggestion = "Hot cocoa or tea with some baked goods would be perfect. For a meal, consider a hot pot or fondue to share with friends.";
            } else {
                foodTitleText = "Weather-Appropriate Nutrition";
                foodSuggestion = "Focus on a balanced diet with seasonal fruits and vegetables to keep your energy levels consistent.";
            }
            
            return { title: foodTitleText, description: foodSuggestion };
        }
        
        // Generate student tip based on weather and time
        function generateStudentTip(condition, temp, isDay) {
            let tipTitle = "";
            let tipDescription = "";
            
            const dayOfWeek = new Date().getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            
            if (condition.includes('rain') || condition.includes('snow')) {
                tipTitle = "Indoor Study Session";
                tipDescription = "Perfect weather for focusing on your studies. Find a cozy spot in the library or your dorm to get some work done.";
            } else if (condition.includes('sunny') && temp > 20) {
                tipTitle = "Outdoor Study Option";
                tipDescription = "Great weather for studying outside! Find a shady spot on campus to get some fresh air while you work.";
            } else if (isWeekend) {
                tipTitle = "Weekend Balance";
                tipDescription = "Remember to balance studying with relaxation. Schedule breaks to avoid burnout during the weekend.";
            } else {
                tipTitle = "Effective Study Strategy";
                tipDescription = "Try the Pomodoro technique: 25 minutes of focused study followed by a 5-minute break. Repeat 4 times then take a longer break.";
            }
            
            return { title: tipTitle, description: tipDescription };
        }
        
        // Update progress bar based on checked tasks
        function updateProgressBar() {
            const totalTasks = taskCheckboxes.length;
            let completedTasks = 0;
            
            taskCheckboxes.forEach(checkbox => {
                if (checkbox.checked) {
                    completedTasks++;
                }
            });
            
            const progressPercentage = (completedTasks / totalTasks) * 100;
            progressBar.style.width = `${progressPercentage}%`;
            progressText.textContent = `${Math.round(progressPercentage)}% Complete`;
            
            // Save progress to localStorage
            const progressData = [];
            taskCheckboxes.forEach(checkbox => {
                progressData.push({ id: checkbox.id, checked: checkbox.checked });
            });
            localStorage.setItem('studyProgress', JSON.stringify(progressData));
        }
        
        // Load progress from localStorage
        function loadProgress() {
            const progressData = JSON.parse(localStorage.getItem('studyProgress'));
            
            if (progressData) {
                progressData.forEach(item => {
                    const checkbox = document.getElementById(item.id);
                    if (checkbox) {
                        checkbox.checked = item.checked;
                    }
                });
                updateProgressBar();
            }
        }
        
        // Get weather data from API
        async function getWeatherData(city, unit = 'c') {
            try {
                loading.style.display = 'block';
                errorMessage.style.display = 'none';
                aiRecommendation.style.display = 'none';
                
                const response = await fetch(
                    `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5&aqi=no&alerts=no`
                );
                
                if (!response.ok) {
                    throw new Error('City not found');
                }
                
                const data = await response.json();
                displayWeatherData(data, unit);
                updateFavoriteButton(data.location.name);
            } catch (error) {
                errorMessage.style.display = 'block';
                console.error('Error fetching weather data:', error);
            } finally {
                loading.style.display = 'none';
            }
        }
        
        // Display weather data
        function displayWeatherData(data, unit) {
            const { location, current, forecast } = data;
            const isDay = current.is_day === 1;
            
            // Update city name and date
            cityName.textContent = location.name;
            updateDateTime();
            
            // Update weather icon and description
            const weatherCondition = current.condition.text.toLowerCase();
            weatherDescription.textContent = current.condition.text;
            
            // Set appropriate icon based on condition
            if (weatherCondition.includes('cloud')) {
                weatherIcon.className = isDay ? 'fas fa-cloud-sun weather-icon' : 'fas fa-cloud-moon weather-icon';
            } else if (weatherCondition.includes('rain')) {
                weatherIcon.className = 'fas fa-cloud-rain weather-icon';
            } else if (weatherCondition.includes('clear')) {
                weatherIcon.className = isDay ? 'fas fa-sun weather-icon' : 'fas fa-moon weather-icon';
            } else if (weatherCondition.includes('snow')) {
                weatherIcon.className = 'fas fa-snowflake weather-icon';
            } else if (weatherCondition.includes('thunder')) {
                weatherIcon.className = 'fas fa-bolt weather-icon';
            } else {
                weatherIcon.className = 'fas fa-cloud weather-icon';
            }
            
            // Update temperature and units
            const temp = unit === 'c' ? current.temp_c : current.temp_f;
            const tempUnit = unit === 'c' ? '°C' : '°F';
            temperature.innerHTML = `${Math.round(temp)}<span>${tempUnit}</span>`;
            
            // Update details
            humidity.textContent = `${current.humidity}%`;
            wind.textContent = unit === 'c' ? `${current.wind_kph} km/h` : `${current.wind_mph} mph`;
            
            const feelsLikeTemp = unit === 'c' ? current.feelslike_c : current.feelslike_f;
            feelsLike.textContent = `${Math.round(feelsLikeTemp)}${tempUnit}`;
            
            pressure.textContent = unit === 'c' ? `${current.pressure_mb} hPa` : `${current.pressure_in} in`;
            
            // Update forecast
            updateForecast(forecast.forecastday, unit);
            
            // Update background and effects
            updateBackground(weatherCondition, isDay);
            createWeatherEffect(weatherCondition);
            
            // Generate and show AI recommendation
            const recommendation = generateAIRecommendation(
                weatherCondition, 
                temp, 
                current.humidity,
                isDay
            );
            aiText.textContent = recommendation;
            aiRecommendation.style.display = 'flex';
            
            // Generate and show food suggestion
            const foodSuggestion = generateFoodSuggestion(weatherCondition, temp);
            foodTitle.textContent = foodSuggestion.title;
            foodDescription.textContent = foodSuggestion.description;
            
            // Generate and show student tip
            const studentTip = generateStudentTip(weatherCondition, temp, isDay);
            studentTipTitle.textContent = studentTip.title;
            studentTipDescription.textContent = studentTip.description;
        }
        
        // Update forecast cards
        function updateForecast(forecastDays, unit) {
            forecastCards.innerHTML = '';
            
            forecastDays.forEach(day => {
                const date = new Date(day.date);
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                
                const forecastCard = document.createElement('div');
                forecastCard.className = 'forecast-card';
                
                const maxTemp = unit === 'c' ? day.day.maxtemp_c : day.day.maxtemp_f;
                const minTemp = unit === 'c' ? day.day.mintemp_c : day.day.mintemp_f;
                const tempUnit = unit === 'c' ? '°C' : '°F';
                
                // Set appropriate icon based on condition
                let forecastIcon = 'fas fa-cloud';
                const condition = day.day.condition.text.toLowerCase();
                
                if (condition.includes('cloud')) {
                    forecastIcon = 'fas fa-cloud';
                } else if (condition.includes('rain')) {
                    forecastIcon = 'fas fa-cloud-rain';
                } else if (condition.includes('clear')) {
                    forecastIcon = 'fas fa-sun';
                } else if (condition.includes('snow')) {
                    forecastIcon = 'fas fa-snowflake';
                } else if (condition.includes('thunder')) {
                    forecastIcon = 'fas fa-bolt';
                }
                
                forecastCard.innerHTML = `
                    <p class="forecast-day">${dayName}</p>
                    <i class="${forecastIcon} forecast-icon"></i>
                    <p class="forecast-temp">${Math.round(maxTemp)}${tempUnit}</p>
                    <p class="forecast-temp">${Math.round(minTemp)}${tempUnit}</p>
                `;
                
                forecastCards.appendChild(forecastCard);
            });
        }
        
        // Toggle temperature unit
        function toggleUnit() {
            currentUnit = currentUnit === 'c' ? 'f' : 'c';
            unitToggle.textContent = currentUnit === 'c' ? '°C / °F' : '°F / °C';
            
            // Refresh weather data with new unit
            if (cityName.textContent !== 'New York') {
                getWeatherData(cityName.textContent, currentUnit);
            }
        }
        
        // Toggle favorite city
        function toggleFavorite() {
            const city = cityName.textContent;
            const index = favoriteCities.indexOf(city);
            
            if (index === -1) {
                // Add to favorites
                favoriteCities.push(city);
                favoriteBtn.classList.add('active');
            } else {
                // Remove from favorites
                favoriteCities.splice(index, 1);
                favoriteBtn.classList.remove('active');
            }
            
            // Save to localStorage
            localStorage.setItem('favoriteCities', JSON.stringify(favoriteCities));
        }
        
        // Update favorite button state
        function updateFavoriteButton(city) {
            if (favoriteCities.includes(city)) {
                favoriteBtn.classList.add('active');
            } else {
                favoriteBtn.classList.remove('active');
            }
        }
        
        // Show search suggestions
        function showSuggestions() {
            const input = cityInput.value.toLowerCase();
            if (input.length < 2) {
                suggestions.style.display = 'none';
                return;
            }
            
            // Filter favorite cities that match input
            const matchedCities = favoriteCities.filter(city => 
                city.toLowerCase().includes(input)
            );
            
            if (matchedCities.length > 0) {
                suggestions.innerHTML = '';
                matchedCities.forEach(city => {
                    const suggestionItem = document.createElement('div');
                    suggestionItem.className = 'suggestion-item';
                    suggestionItem.textContent = city;
                    suggestionItem.addEventListener('click', () => {
                        cityInput.value = city;
                        suggestions.style.display = 'none';
                        getWeatherData(city, currentUnit);
                    });
                    suggestions.appendChild(suggestionItem);
                });
                suggestions.style.display = 'block';
            } else {
                suggestions.style.display = 'none';
            }
        }
        
        // Switch between feature tabs
        function switchTab(tabName) {
            // Update tabs
            featureTabs.forEach(tab => {
                if (tab.dataset.tab === tabName) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
            
            // Update content
            featureContents.forEach(content => {
                if (content.id === `${tabName}-content`) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        }
        
        // Event Listeners
        searchBtn.addEventListener('click', () => {
            if (cityInput.value.trim() !== '') {
                getWeatherData(cityInput.value, currentUnit);
            }
        });
        
        cityInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter' && cityInput.value.trim() !== '') {
                getWeatherData(cityInput.value, currentUnit);
            }
            showSuggestions();
        });
        
        cityInput.addEventListener('focus', showSuggestions);
        
        document.addEventListener('click', (e) => {
            if (!cityInput.contains(e.target) && !suggestions.contains(e.target)) {
                suggestions.style.display = 'none';
            }
        });
        
        unitToggle.addEventListener('click', toggleUnit);
        
        favoriteBtn.addEventListener('click', toggleFavorite);
        
        // Feature tab event listeners
        featureTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                switchTab(tab.dataset.tab);
            });
        });
        
        // Task checkbox event listeners
        taskCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateProgressBar);
        });
        
        // Initialize app
        updateDateTime();
        setInterval(updateDateTime, 60000); // Update time every minute
        
        // Load progress from localStorage
        loadProgress();
        
        // Load initial weather data for default city
        getWeatherData('New York', currentUnit);


        // -----------------------------
// Chatbot with Voice + Text
// -----------------------------
const chatWindow = document.getElementById("chat-window");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const voiceBtn = document.getElementById("voice-btn");

// Basic chatbot responses
function getBotReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes("weather")) {
    return `Currently, it's ${temperature.textContent} in ${cityName.textContent} with ${weatherDescription.textContent}.`;
  } else if (msg.includes("humidity")) {
    return `The humidity in ${cityName.textContent} is ${humidity.textContent}.`;
  } else if (msg.includes("wind")) {
    return `Wind speed is ${wind.textContent}.`;
  } else if (msg.includes("temperature")) {
    return `The temperature is ${temperature.textContent}.`;
  } else if (msg.includes("hello") || msg.includes("hi")) {
    return "Hi there! 👋 How can I help you today?";
  } else if (msg.includes("bye")) {
    return "Goodbye! Stay weather-wise 🌤️";
  } else {
    return "I'm your WeatherWise assistant 🌦️. You can ask me about weather, humidity, wind, or temperature.";
  }
}

// Add chat message to window
function addMessage(message, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("chat-message", sender === "user" ? "user-message" : "bot-message");
  msgDiv.textContent = message;
  chatWindow.appendChild(msgDiv);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Text to speech
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 1;
  window.speechSynthesis.speak(speech);
}

// Handle text send
chatSend.addEventListener("click", () => {
  const userMsg = chatInput.value.trim();
  if (userMsg === "") return;

  addMessage(userMsg, "user");
  chatInput.value = "";

  const botReply = getBotReply(userMsg);
  setTimeout(() => {
    addMessage(botReply, "bot");
    speak(botReply);
  }, 600);
});

// Voice input handling
voiceBtn.addEventListener("click", () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = (event) => {
    const voiceText = event.results[0][0].transcript;
    chatInput.value = voiceText;
    chatSend.click();
  };

  recognition.onerror = (event) => {
    addMessage("Sorry, I couldn't hear you clearly. Please try again.", "bot");
  };
});


// Floating chatbot toggle
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotPopup = document.getElementById("chatbot-popup");

chatbotToggle.addEventListener("click", () => {
  chatbotPopup.classList.toggle("open");

  // Change icon when opened/closed
  if (chatbotPopup.classList.contains("open")) {
    chatbotToggle.innerHTML = '<i class="fas fa-times"></i>';
  } else {
    chatbotToggle.innerHTML = '<i class="fas fa-comments"></i>';
  }
});


// -----------------------------
// Auto minimize chatbot after inactivity
// -----------------------------
let inactivityTimer;

// Function to reset inactivity timer
function resetInactivityTimer() {
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(() => {
    if (chatbotPopup.classList.contains("open")) {
      chatbotPopup.classList.remove("open");
      chatbotToggle.innerHTML = '<i class="fas fa-comments"></i>';
      addMessage("Chat closed due to inactivity ⏰", "bot");
    }
  }, 30000); // 30 seconds
}

// Reset timer on user actions
["click", "keypress", "mousemove", "touchstart"].forEach(evt => {
  document.addEventListener(evt, resetInactivityTimer);
});

// Start timer when chatbot is opened
chatbotToggle.addEventListener("click", () => {
  if (chatbotPopup.classList.contains("open")) {
    resetInactivityTimer();
  } else {
    clearTimeout(inactivityTimer);
  }
});
