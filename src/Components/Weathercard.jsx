import React from 'react'

const Weathercard = ({weather}) => {
    if(!weather) return null
  return (
    <div className='text-center'>
        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="weather Icon" />
        <h3 className="fw-bold">{weather.name}, {weather.sys.country}</h3>
        <h1 className="display-4 fw-bold" >{Math.round(weather.main.temp)}°C</h1>
        <p className="text-capitalize">{weather.weather[0].description}</p>

    <div className="row mt-4">
        <div className="col-6">
            <div className="border rounded p-3">
                <h6>💧 Humidity</h6>
                <p>{weather.main.humidity} %</p>
            </div>
        </div>
        <div className="col-6">
            <div className="border rounded p-3">
                <h6>💨 Wind</h6>
                <p>{weather.wind.speed} m/s</p>
            </div>
        </div>
    </div>

    <div className="row mt-3">
        <div className="col-6">
            <div className="border rounded p-3">
                <h6>🌡 Feels Like</h6>
                <p>{Math.round(weather.main.feels_like)} °C</p>
            </div>
        </div>
        <div className="col-6">
            <div className="border rounded p-3">
                <h6>📊 Pressure</h6>
                <p>{weather.main.pressure} hpa</p>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Weathercard