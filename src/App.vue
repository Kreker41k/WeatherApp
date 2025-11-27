<template>
  <div id="app">
    <div class="container">
      <header class="header">
        <h1>Погода</h1>
        <p>Узнайте текущую погоду в любом городе</p>
      </header>

      <div class="search-section">
        <div class="search-box">
          <input
            v-model="city"
            @keyup.enter="getWeather"
            type="text"
            placeholder="Введите город..."
            class="search-input"
          >
          <button 
            @click="getWeather" 
            :disabled="loading"
            class="search-button"
          >
            {{ loading ? 'Поиск...' : 'Найти' }}
          </button>
        </div>
      </div>

      <WeatherCard
        :data="state.data"
        :loading="state.loading"
        :error="state.error"
      />

      <footer class="footer">
        <p>Данные предоставлены OpenWeatherMap</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import WeatherCard from './components/WeatherCard.vue';
import { useWeather } from './composables/useWeather';

const city = ref('');
const { state, fetchWeather } = useWeather();

const loading = ref(false);

const getWeather = async () => {
  if (!city.value.trim()) return;
  
  loading.value = true;
  await fetchWeather(city.value);
  loading.value = false;
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #d5a6bd 0%, #e4edf5 100%);
  min-height: 100vh;
  color: #333;
}

#app {
  min-height: 100vh;
  padding: 2rem 1rem;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
  color: #2d3436;
}

.header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.header p {
  font-size: 1.1rem;
  opacity: 0.8;
}

.search-section {
  margin-bottom: 2rem;
}

.search-box {
  display: flex;
  gap: 1rem;
  max-width: 400px;
  margin: 0 auto;
}

.search-input {
  flex: 1;
  padding: 1rem;
  border: none;
  border-radius: 15px;
  font-size: 1rem;
  outline: none;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.search-button {
  padding: 1rem 2rem;
  background: #c27ba0;
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.search-button:hover:not(:disabled) {
  background: #a64d79;
  transform: translateY(-2px);
  box-shadow: 0 7px 20px rgba(0, 0, 0, 0.15);
}

.search-button:disabled {
  background: #b2bec3;
  cursor: not-allowed;
  transform: none;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.footer {
  text-align: center;
  margin-top: 2rem;
  color: #2d3436;
  opacity: 0.7;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .search-box {
    flex-direction: column;
  }
  
  .header h1 {
    font-size: 2rem;
  }
}
</style>
[file content end]