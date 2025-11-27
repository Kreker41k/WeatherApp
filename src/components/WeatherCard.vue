<template>
  <div class="weather-card" :class="{ loading: loading }">
    <div v-if="loading" class="loading">Загрузка...</div>
    
    <div v-else-if="error" class="error">
      {{ error }}
    </div>
    
    <div v-else-if="data" class="weather-content">
      <div class="weather-main-grid">
        <div class="city-temp-card glass-card">
          <h2 class="city-name">{{ data.name }}</h2>
          <div class="temperature">
            {{ Math.round(data.main.temp) }}°C
          </div>
        </div>
        
        <div class="weather-info-card glass-card">
          <div class="description">
            {{ data.weather[0].description }}
          </div>
          <div class="feels-like">
            Ощущается как: {{ Math.round(data.main.feels_like) }}°C
          </div>
        </div>
      </div>

      <div class="weather-details-grid">
        <div class="detail-card glass-card">
          <div class="detail-content">
            <span class="label">Влажность</span>
            <span class="value">{{ data.main.humidity }}%</span>
          </div>
        </div>
        <div class="detail-card glass-card">
          <div class="detail-content">
            <span class="label">Давление</span>
            <span class="value">{{ data.main.pressure }} hPa</span>
          </div>
        </div>
        <div class="detail-card glass-card">
          <div class="detail-content">
            <span class="label">Ветер</span>
            <span class="value">{{ data.wind.speed }} м/с</span>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="no-data">
      Введите город для поиска погоды
    </div>
  </div>
</template>

<script setup lang="ts">
import type { WeatherData } from '@/types/weather';

defineProps<{
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
}>();
</script>

<style scoped>
.weather-card {
  background: transparent;
  border-radius: 25px;
  padding: 2rem;
  color: #2d3436;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading {
  background: rgba(245, 247, 250, 0.8);
}

.error {
  text-align: center;
  font-size: 1.2rem;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.no-data {
  text-align: center;
  font-size: 1.2rem;
  opacity: 0.8;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.weather-content {
  width: 100%;
}

.weather-main-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.glass-card {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.city-temp-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.city-name {
  margin: 0 0 1rem 0;
  font-size: 1.8rem;
  font-weight: 600;
  color: #2d3436;
}

.temperature {
  font-size: 3.5rem;
  font-weight: bold;
  color: #c27ba0;
}

.weather-info-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.description {
  font-size: 1.4rem;
  margin-bottom: 1rem;
  text-transform: capitalize;
  font-weight: 500;
  color: #2d3436;
}

.feels-like {
  font-size: 1.1rem;
  opacity: 0.8;
  color: #636e72;
}

.weather-details-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.detail-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem;
}

.detail-content {
  display: flex;
  flex-direction: column;
}

.label {
  font-size: 0.9rem;
  opacity: 0.7;
  margin-bottom: 0.3rem;
}

.value {
  font-size: 1.3rem;
  font-weight: bold;
  color: #c27ba0;
}

@media (max-width: 768px) {
  .weather-main-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .weather-details-grid {
    grid-template-columns: 1fr;
  }
  
  .city-name {
    font-size: 1.5rem;
  }
  
  .temperature {
    font-size: 2.8rem;
  }
  
  .description {
    font-size: 1.2rem;
  }
}
</style>
[file content end]