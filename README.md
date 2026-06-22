# Weather Mobile App

A beautiful and functional mobile weather application built with React Native and Expo. This app demonstrates core mobile development concepts including API integration, state management, and responsive UI design.

## Features

✨ **Real-time Weather Data** - Fetches current weather from Open-Meteo API (no API key required)
📍 **Location Display** - Shows weather for New York (easily customizable)
🌡️ **Temperature & Conditions** - Clear display of current temperature and weather conditions
💨 **Wind Speed** - Real-time wind speed information
🔄 **Pull-to-Refresh** - Update weather data with a simple pull gesture
🎨 **Beautiful UI** - Modern gradient design with smooth animations
📱 **Cross-platform** - Works on iOS, Android, and Web

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

1. Clone the repository:
```bash
git clone https://github.com/pasha124-hash/App-mobile.git
cd App-mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the app:
```bash
npm start
```

### Running on Different Platforms

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Web:**
```bash
npm run web
```

## Project Structure

```
App-mobile/
├── App.js          # Main app component
├── package.json    # Project dependencies
└── README.md       # This file
```

## API Used

This app uses the **Open-Meteo API** - a free weather API that doesn't require authentication:
- Endpoint: `https://api.open-meteo.com/v1/forecast`
- No API key needed
- Rate limit: 10,000 requests/day

## Customization

### Change Location

Edit the coordinates in `App.js`:
```javascript
// Replace with your desired latitude and longitude
const response = await axios.get(
  'https://api.open-meteo.com/v1/forecast?latitude=YOUR_LAT&longitude=YOUR_LONG&...'
);
```

### Modify Styling

All styles are defined in the `StyleSheet.create()` at the bottom of `App.js`. Customize colors, fonts, and layout to your preference.

## Technologies Used

- **React Native** - Cross-platform mobile framework
- **Expo** - React Native development platform
- **Axios** - HTTP client for API requests
- **Open-Meteo API** - Weather data provider

## Future Enhancements

- [ ] Multi-city support
- [ ] Geolocation integration
- [ ] Weekly forecast
- [ ] Local storage for favorites
- [ ] Dark/Light theme toggle
- [ ] Weather alerts

## License

MIT License - Feel free to use this project for learning and development!

## Support

If you encounter any issues, please check:
1. Node.js and npm are installed correctly
2. Expo CLI is up to date: `expo upgrade`
3. Internet connection is stable
4. No firewall blocking API requests

---

**Happy coding! 🚀**
