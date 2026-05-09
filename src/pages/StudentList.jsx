import { useContext } from 'react'

import { StudentContext } from '../context/StudentContext'

function StudentList() {
  const students = [
    {
      id: 1,
      name: 'Arun',
      rollNumber: '101',
      course: 'React JS',
    },

    {
      id: 2,
      name: 'Priya',
      rollNumber: '102',
      course: 'Python',
    },

    {
      id: 3,
      name: 'Kavin',
      rollNumber: '103',
      course: 'Java',
    },

    {
      id: 4,
      name: 'Meena',
      rollNumber: '104',
      course: 'MongoDB',
    },
  ]

  const { addFavouriteStudent } =
    useContext(StudentContext)

  return (
    <div className="container">
      <h1>Student List</h1>

      <div className="grid">
        {students.map((student) => (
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
                addFavouriteStudent(student)
              }
            >
              Add to Favourite
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default StudentList