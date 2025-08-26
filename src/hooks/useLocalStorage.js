import { useState, useEffect } from 'react'

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error)
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error)
    }
  }

  // Limitar el historial a 20 elementos máximo
  const addToHistory = (newItem) => {
    setValue(prevHistory => {
      const updatedHistory = [...prevHistory, newItem]
      // Mantener solo los últimos 20 elementos
      return updatedHistory.slice(-20)
    })
  }

  // Limpiar historial
  const clearHistory = () => {
    setValue([])
  }

  return [storedValue, setValue, addToHistory, clearHistory]
}

export default useLocalStorage