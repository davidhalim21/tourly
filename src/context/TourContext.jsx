import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const TourContext = createContext(null)

const SAMPLE_DATA = {
  tours: [
    {
      id: 'tour-1',
      name: 'Southeast Asia Summer Tour 2024',
      band: 'The Resonants',
      startDate: '2024-07-10',
      endDate: '2024-07-20',
      color: '#7C3AED',
      days: [
        {
          id: 'day-1',
          date: '2024-07-10',
          city: 'Jakarta, Indonesia',
          events: [
            {
              id: 'evt-1',
              type: 'flight',
              time: '08:00',
              title: 'Flight to Jakarta',
              details: {
                airline: 'Garuda Indonesia',
                flightNo: 'GA-401',
                from: 'Bali (DPS)',
                to: 'Jakarta (CGK)',
                departure: '08:00',
                arrival: '09:10',
                terminal: 'Terminal 3',
                confirmation: 'GA123XY',
                notes: 'Check in 2 hours early. Baggage allowance: 30kg.',
              },
            },
            {
              id: 'evt-2',
              type: 'hotel',
              time: '12:00',
              title: 'Check-in: Grand Hyatt Jakarta',
              details: {
                name: 'Grand Hyatt Jakarta',
                address: 'Jl. M.H. Thamrin No.28-30, Jakarta',
                checkIn: '12:00',
                checkOut: '2024-07-12 12:00',
                confirmation: 'HYT-998812',
                phone: '+62 21 2992 1234',
                notes: '10 rooms booked. Breakfast included.',
              },
            },
            {
              id: 'evt-3',
              type: 'soundcheck',
              time: '16:00',
              title: 'Soundcheck — Istora Senayan',
              details: {
                venue: 'Istora Senayan',
                address: 'Jl. Pintu I Senayan, Jakarta',
                time: '16:00',
                duration: '2 hours',
                contact: 'Budi Santoso (Venue Tech)',
                phone: '+62 812 9988 7766',
                notes: 'Stage plot and input list sent on June 20. Backline provided.',
              },
            },
          ],
        },
        {
          id: 'day-2',
          date: '2024-07-11',
          city: 'Jakarta, Indonesia',
          events: [
            {
              id: 'evt-4',
              type: 'transport',
              time: '17:00',
              title: 'Van to venue',
              details: {
                from: 'Grand Hyatt Jakarta',
                to: 'Istora Senayan',
                time: '17:00',
                driver: 'Pak Agus',
                phone: '+62 812 5544 3322',
                vehicle: '2x Toyota HiAce (12-seat)',
                notes: 'All crew departs together. Load the gear van first.',
              },
            },
            {
              id: 'evt-5',
              type: 'performance',
              time: '20:00',
              title: 'Show — Istora Senayan',
              details: {
                venue: 'Istora Senayan',
                address: 'Jl. Pintu I Senayan, Jakarta',
                doorsOpen: '18:30',
                stageTime: '20:00',
                setLength: '90 minutes',
                capacity: '8,000',
                promoter: 'Java Musikindo',
                notes: 'Meet & greet after show in VIP room B. Guest list at box office.',
              },
            },
            {
              id: 'evt-6',
              type: 'meal',
              time: '23:30',
              title: 'Post-show dinner',
              details: {
                name: 'Namaaz Dining',
                address: 'Jl. Dukuh Patra IV No.1, Jakarta',
                time: '23:30',
                reservation: 'Under "Java Musikindo" — 14 pax',
                notes: 'Private dining room reserved. Vegetarian options available.',
              },
            },
          ],
        },
      ],
    },
  ],
}

export function TourProvider({ children }) {
  const [tours, setTours] = useState(() => {
    try {
      const saved = localStorage.getItem('tourly_tours')
      return saved ? JSON.parse(saved) : SAMPLE_DATA.tours
    } catch {
      return SAMPLE_DATA.tours
    }
  })

  useEffect(() => {
    localStorage.setItem('tourly_tours', JSON.stringify(tours))
  }, [tours])

  function createTour(data) {
    const newTour = {
      id: uuidv4(),
      name: data.name,
      band: data.band,
      startDate: data.startDate,
      endDate: data.endDate,
      color: data.color || '#7C3AED',
      days: [],
    }
    setTours(prev => [...prev, newTour])
    return newTour.id
  }

  function updateTour(tourId, data) {
    setTours(prev => prev.map(t => t.id === tourId ? { ...t, ...data } : t))
  }

  function deleteTour(tourId) {
    setTours(prev => prev.filter(t => t.id !== tourId))
  }

  function addDay(tourId, date, city) {
    const newDay = { id: uuidv4(), date, city, events: [] }
    setTours(prev => prev.map(t => {
      if (t.id !== tourId) return t
      const days = [...t.days, newDay].sort((a, b) => a.date.localeCompare(b.date))
      return { ...t, days }
    }))
    return newDay.id
  }

  function updateDay(tourId, dayId, data) {
    setTours(prev => prev.map(t => {
      if (t.id !== tourId) return t
      return { ...t, days: t.days.map(d => d.id === dayId ? { ...d, ...data } : d) }
    }))
  }

  function deleteDay(tourId, dayId) {
    setTours(prev => prev.map(t => {
      if (t.id !== tourId) return t
      return { ...t, days: t.days.filter(d => d.id !== dayId) }
    }))
  }

  function addEvent(tourId, dayId, eventData) {
    const newEvent = { id: uuidv4(), ...eventData }
    setTours(prev => prev.map(t => {
      if (t.id !== tourId) return t
      return {
        ...t,
        days: t.days.map(d => {
          if (d.id !== dayId) return d
          const events = [...d.events, newEvent].sort((a, b) => a.time.localeCompare(b.time))
          return { ...d, events }
        }),
      }
    }))
  }

  function updateEvent(tourId, dayId, eventId, eventData) {
    setTours(prev => prev.map(t => {
      if (t.id !== tourId) return t
      return {
        ...t,
        days: t.days.map(d => {
          if (d.id !== dayId) return d
          const events = d.events
            .map(e => e.id === eventId ? { ...e, ...eventData } : e)
            .sort((a, b) => a.time.localeCompare(b.time))
          return { ...d, events }
        }),
      }
    }))
  }

  function deleteEvent(tourId, dayId, eventId) {
    setTours(prev => prev.map(t => {
      if (t.id !== tourId) return t
      return {
        ...t,
        days: t.days.map(d => {
          if (d.id !== dayId) return d
          return { ...d, events: d.events.filter(e => e.id !== eventId) }
        }),
      }
    }))
  }

  function getTour(tourId) {
    return tours.find(t => t.id === tourId)
  }

  return (
    <TourContext.Provider value={{
      tours, getTour,
      createTour, updateTour, deleteTour,
      addDay, updateDay, deleteDay,
      addEvent, updateEvent, deleteEvent,
    }}>
      {children}
    </TourContext.Provider>
  )
}

export function useTours() {
  return useContext(TourContext)
}
