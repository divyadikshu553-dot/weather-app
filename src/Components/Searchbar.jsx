import React from 'react'

const Searchbar = ({city, setCity, searchWeather}) => {
  return (
    <>
    <div className="input-group mb-4">
        <input type="text"
                className='form-control'
                placeholder='Enter city name'
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => {
                    if(e.key === "Enter"){
                        searchWeather()
                    }
                }}/>
        <button className='btn btn-danger' onClick={() =>searchWeather()}> Search</button>
    </div>
    </>
  )
}

export default Searchbar

