'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-draw/dist/leaflet.draw.css'
import 'leaflet-draw'

// Fix marker icon issue in Next.js
delete L.Icon.Default.prototype._getIconUrl

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const WorkingMap = ({
  onPolygonComplete,
  initialPolygon = [],
  country,
  state,
  city,
}) => {
  const mapRef = useRef(null)
  const mapInstance = useRef(null)
  const polygonLayerRef = useRef(null)
  const drawnItemsRef = useRef(null)

  // CREATE MAP
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return

    const map = L.map(mapRef.current).setView([20.5937, 78.9629], 5)

    mapInstance.current = map

    // OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)

    const drawnItems = new L.FeatureGroup()
    map.addLayer(drawnItems)
    drawnItemsRef.current = drawnItems

    const drawControl = new L.Control.Draw({
      draw: {
        polygon: true,
        rectangle: false,
        circle: false,
        marker: false,
        polyline: false,
      },
      edit: {
        featureGroup: drawnItems,
      },
    })

    map.addControl(drawControl)

    // POLYGON CREATED
    map.on(L.Draw.Event.CREATED, function (event) {
      const layer = event.layer

      if (polygonLayerRef.current) {
        drawnItems?.removeLayer(polygonLayerRef.current)
      }

      polygonLayerRef.current = layer
      drawnItems?.addLayer(layer)

      const coords = layer?.getLatLngs()?.[0]?.map((latlng) => ({
        lat: latlng.lat,
        lng: latlng.lng,
      }))

      onPolygonComplete(coords)
    })

    // POLYGON EDITED
    map.on(L.Draw.Event.EDITED, function () {
      if (!polygonLayerRef.current) return

      const coords = polygonLayerRef?.current?.getLatLngs()[0].map((latlng) => ({
        lat: latlng.lat,
        lng: latlng.lng,
      }))

      onPolygonComplete(coords)
    })

    // LOAD EXISTING POLYGON
    if (initialPolygon.length > 0) {
      const latlngs = initialPolygon.map((p) => [p.lat, p.lng])

      const polygon = L.polygon(latlngs, {
        color: 'red',
      })

      polygonLayerRef.current = polygon
      drawnItemsRef.current.addLayer(polygon)

      map.fitBounds(polygon.getBounds())
    }

    return () => {
      map.remove()
    }
  }, [initialPolygon, onPolygonComplete])

  // AUTO ZOOM LOCATION
  useEffect(() => {
    const searchLocation = async () => {
      if (!mapInstance.current) return

      let query = ''

      if (city && state && country) {
        query = `${city}, ${state}, ${country}`
      } else if (state && country) {
        query = `${state}, ${country}`
      } else if (country) {
        query = country
      } else {
        return
      }

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            query
          )}`
        )

        const data = await res.json()

        if (data.length > 0) {
          const lat = parseFloat(data[0].lat)
          const lon = parseFloat(data[0].lon)

          let zoom = 5
          if (state) zoom = 7
          if (city) zoom = 11

          mapInstance.current.setView([lat, lon], zoom)
        }
      } catch (error) {
        console.log('Location search error', error)
      }
    }

    const delay = setTimeout(() => {
      searchLocation()
    }, 500)

    return () => clearTimeout(delay)
  }, [country, state, city])

  return (
    <div
      ref={mapRef}
      style={{
        height: '400px',
        width: '100%',
        borderRadius: '6px',
        border: '1px solid #ddd',
      }}
    />
  )
}

export default WorkingMap
