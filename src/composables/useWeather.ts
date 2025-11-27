import { ref } from 'vue';
import type { WeatherData, WeatherState } from '@/types/weather';

const API_KEY = 'de3bc123d4640da0aa4f91955ac52505';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export function useWeather() {
  const state = ref<WeatherState>({
    data: null,
    loading: false,
    error: null
  });

  const fetchWeather = async (city: string) => {
    state.value.loading = true;
    state.value.error = null;

    try {
      const response = await fetch(
        `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=ru`
      );

      if (!response.ok) {
        throw new Error('Город не найден');
      }

      const data: WeatherData = await response.json();
      state.value.data = data;
    } catch (error) {
      state.value.error = error instanceof Error ? error.message : 'Произошла ошибка';
    } finally {
      state.value.loading = false;
    }
  };

  return {
    state,
    fetchWeather
  };
}