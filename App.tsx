import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

import * as Location from 'expo-location';

export default function App() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [weather, setWeather] = useState<any>(null);

  async function getLocation() {

    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied');
      return;
    }

    let location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    setLocation(location);
  }

  async function getWeather() {
    if (location !== null) {
      const latitude = location.coords.latitude;
      const longitude = location.coords.longitude;


      const response = await fetch(
        // Tuohon kohtaan API, '...&appid=API_KEY'
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=API_KEY`
      );

      
      const data = await response.json();

      setWeather(data);
    }
  }

  useEffect(() => {
    if (location) {
      getWeather();
    }
  }, [location]);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <Button
        title="Get Location"
        onPress={getLocation}
      />
      <Text>
        {weather
          ? `City: ${weather.name}`
          : ''}
      </Text>

      <Text>
        {weather && weather.main
          ? `Temperature: ${(weather.main.temp - 273.15).toFixed(1)} Celcius`
          : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});