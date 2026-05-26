"use client"

import { useState, useEffect } from "react"
import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer, CloudSnow } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface WeatherData {
  temperature: number
  description: string
  humidity: number
  windSpeed: number
  icon: string
  location: string
}

// Mock weather data (in production, use a real weather API)
const mockWeatherData: WeatherData = {
  temperature: 18,
  description: "Αίθριος",
  humidity: 65,
  windSpeed: 12,
  icon: "clear",
  location: "Μελισσουργοί, Άρτα"
}

const weatherIcons = {
  clear: Sun,
  clouds: Cloud,
  rain: CloudRain,
  snow: CloudSnow,
  default: Cloud
}

const weatherDescriptions = {
  clear: "Αίθριος",
  clouds: "Νεφώσεις",
  rain: "Βροχή",
  snow: "Χιόνι",
  default: "Ασθενής"
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Using Open-Meteo API (free, no API key required)
        // Coordinates for Melissourgoi, Arta region (approximate)
        const lat = 39.5
        const lon = 21.0
        
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,windspeed_10m`
        )
        
        if (!response.ok) throw new Error('Failed to fetch weather')
        
        const data = await response.json()
        
        const weatherData: WeatherData = {
          temperature: Math.round(data.current_weather.temperature),
          description: getWeatherDescription(data.current_weather.weathercode),
          humidity: data.hourly.relativehumidity_2m[0],
          windSpeed: Math.round(data.hourly.windspeed_10m[0]),
          icon: getWeatherIcon(data.current_weather.weathercode),
          location: "Μελισσουργοί, Άρτα"
        }
        
        setWeather(weatherData)
      } catch (err) {
        console.error('Weather error:', err)
        setError('Unable to load weather data')
        // Set fallback data
        setWeather(mockWeatherData)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
    
    // Refresh weather every 10 minutes
    const interval = setInterval(fetchWeather, 10 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  function getWeatherDescription(code: number): string {
    const descriptions: { [key: number]: string } = {
      0: "Αίθριος",
      1: "Λίγα σύννεφα", 
      2: "Μερικά σύννεφα",
      3: "Πολλά σύννεφα",
      45: "Ομίχλη",
      48: "Ομίχλη με παγοκρυστάλλους",
      51: "Απαλή ψιλή βροχή",
      53: "Μέτρια ψιλή βροχή",
      55: "Πυκνή ψιλή βροχή",
      56: "Απαλή παγωμένη βροχή",
      57: "Μέτρια παγωμένη βροχή",
      61: "Απαλή βροχή",
      63: "Μέτρια βροχή",
      65: "Πυκνή βροχή",
      66: "Απαλή χιονόνερο",
      67: "Μέτριο χιονόνερο",
      71: "Απαλή χιονόπτωση",
      73: "Μέτρια χιονόπτωση",
      75: "Πυκνή χιονόπτωση",
      80: "Απαλή καταιγίδα",
      81: "Μέτρια καταιγίδα",
      82: "Πυκνή καταιγίδα",
      95: "Απαλή καταιγίδα με χαλάζι",
      96: "Μέτρια καταιγίδα με χαλάζι",
      99: "Πυκνή καταιγίδα με χαλάζι"
    }
    return descriptions[code] || "Αίθριος"
  }

  function getWeatherIcon(code: number): string {
    if (code === 0) return "clear"
    if (code >= 1 && code <= 3) return "clouds"
    if (code >= 45 && code <= 48) return "clouds"
    if (code >= 51 && code <= 67) return "rain"
    if (code >= 71 && code <= 75) return "snow"
    if (code >= 80 && code <= 99) return "rain"
    return "clear"
  }

  if (loading || !weather) {
    return (
      <Card className="w-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Καιρός</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const WeatherIcon = weatherIcons[weather.icon as keyof typeof weatherIcons] || weatherIcons.default

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Thermometer className="h-4 w-4" />
          Καιρός
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WeatherIcon className="h-8 w-8 text-primary" />
            <div>
              <div className="text-2xl font-bold">{weather.temperature}°C</div>
              <div className="text-xs text-muted-foreground">
                {weatherDescriptions[weather.icon as keyof typeof weatherDescriptions] || weather.description}
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-1">
            <Droplets className="h-3 w-3 text-blue-500" />
            <span>Υγρασία: {weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-1">
            <Wind className="h-3 w-3 text-gray-500" />
            <span>Άνεμος: {weather.windSpeed} km/h</span>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground border-t pt-2">
          {weather.location}
        </div>
      </CardContent>
    </Card>
  )
}
