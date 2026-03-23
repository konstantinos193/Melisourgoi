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
  const [weather, setWeather] = useState<WeatherData>(mockWeatherData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setWeather(mockWeatherData)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const WeatherIcon = weatherIcons[weather.icon as keyof typeof weatherIcons] || weatherIcons.default

  if (loading) {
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
