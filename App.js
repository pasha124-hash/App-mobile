import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import axios from 'axios';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Using Open-Meteo API (free, no API key needed)
      const response = await axios.get(
        'https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current=temperature_2m,weather_code,wind_speed_10m&timezone=America/New_York'
      );
      
      setWeather({
        temperature: response.data.current.temperature_2m,
        windSpeed: response.data.current.wind_speed_10m,
        weatherCode: response.data.current.weather_code,
        location: 'New York, NY',
        timezone: response.data.timezone,
        timestamp: new Date().toLocaleTimeString()
      });
    } catch (err) {
      setError('Failed to fetch weather data');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchWeather();
  };

  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: '☀️ Clear sky',
      1: '🌤️ Mainly clear',
      2: '⛅ Partly cloudy',
      3: '☁️ Overcast',
      45: '🌫️ Foggy',
      48: '🌫️ Depositing rime fog',
      51: '🌧️ Light drizzle',
      53: '🌧️ Moderate drizzle',
      55: '🌧️ Dense drizzle',
      61: '🌧️ Slight rain',
      63: '🌧️ Moderate rain',
      65: '🌧️ Heavy rain',
      71: '❄️ Slight snow',
      73: '❄️ Moderate snow',
      75: '❄️ Heavy snow',
      80: '🌧️ Slight rain showers',
      81: '🌧️ Moderate rain showers',
      82: '🌧️ Violent rain showers',
      85: '❄️ Slight snow showers',
      86: '❄️ Heavy snow showers',
      95: '⛈️ Thunderstorm',
      96: '⛈️ Thunderstorm with slight hail',
      99: '⛈️ Thunderstorm with heavy hail',
    };
    return weatherCodes[code] || 'Unknown';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={styles.title}>Weather App</Text>

        {loading && !refreshing ? (
          <View style={styles.centerContent}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={styles.loadingText}>Fetching weather...</Text>
          </View>
        ) : error ? (
          <View style={styles.centerContent}>
            <Text style={styles.errorText}>❌ {error}</Text>
            <Text style={styles.retryText}>Pull down to refresh</Text>
          </View>
        ) : weather ? (
          <View style={styles.weatherContainer}>
            <Text style={styles.location}>{weather.location}</Text>
            
            <View style={styles.temperatureCard}>
              <Text style={styles.temperature}>{Math.round(weather.temperature)}°C</Text>
              <Text style={styles.weatherDescription}>
                {getWeatherDescription(weather.weatherCode)}
              </Text>
            </View>

            <View style={styles.detailsContainer}>
              <View style={styles.detailCard}>
                <Text style={styles.detailLabel}>Wind Speed</Text>
                <Text style={styles.detailValue}>{weather.windSpeed} km/h</Text>
              </View>

              <View style={styles.detailCard}>
                <Text style={styles.detailLabel}>Updated</Text>
                <Text style={styles.detailValue}>{weather.timestamp}</Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>🔄 Pull down to refresh</Text>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e3c72',
    paddingTop: 40,
  },
  scrollView: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#fff',
  },
  errorText: {
    fontSize: 18,
    color: '#ff6b6b',
    marginBottom: 10,
  },
  retryText: {
    fontSize: 14,
    color: '#bbb',
  },
  weatherContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  location: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
  },
  temperatureCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 30,
    marginBottom: 20,
    alignItems: 'center',
  },
  temperature: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#fff',
  },
  weatherDescription: {
    fontSize: 20,
    color: '#e0e0e0',
    marginTop: 10,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  detailCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#bbb',
    marginBottom: 5,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#999',
  },
});
