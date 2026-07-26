function Forecast({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-cards">
        {forecast.map((day) => (
          <div key={day.date} className="forecast-card">
            <p className="forecast-date">
              {new Date(day.date).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
            />
            <p className="forecast-temp">{Math.round(day.temp)}°C</p>
            <p className="forecast-desc">{day.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;