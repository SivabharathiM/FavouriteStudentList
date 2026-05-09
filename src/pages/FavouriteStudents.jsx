import { useContext } from 'react'

import { StudentContext } from '../context/StudentContext'

function FavouriteStudents() {
  const {
    favouriteStudents,
    removeFavouriteStudent,
  } = useContext(StudentContext)

  return (
    <div className="container">
      <h1>Favourite Students</h1>

      {favouriteStudents.length === 0 ? (
        <h3>
          No favourite students added yet
        </h3>
      ) : (
        <div className="grid">
          {favouriteStudents.map((student) => (
            <div
              key={student.id}
              className="card"
            >
              <h3>{student.name}</h3>

              <p>
                Roll Number:
                {student.rollNumber}
              </p>

              <p>
                Course:
                {student.course}
              </p>

              <button
                onClick={() =>
                  removeFavouriteStudent(
                    student.id
                  )
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FavouriteStudents