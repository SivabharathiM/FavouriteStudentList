import {
  createContext,
  useState,
} from 'react'

export const StudentContext = createContext()

export const StudentProvider = ({ children }) => {
  const [favouriteStudents, setFavouriteStudents] =
    useState([])

  // Add Student
  const addFavouriteStudent = (student) => {
    const alreadyExists =
      favouriteStudents.find(
        (item) => item.id === student.id
      )
       if (!alreadyExists) {
      setFavouriteStudents([
        ...favouriteStudents,
        student,
      ])
    }
  }

  // Remove Student
  const removeFavouriteStudent = (id) => {
    setFavouriteStudents(
      favouriteStudents.filter(
        (student) => student.id !== id
      )
    )
  }
  return (
    <StudentContext.Provider
      value={{
        favouriteStudents,
        addFavouriteStudent,
        removeFavouriteStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  )
}