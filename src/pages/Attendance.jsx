import React, { useEffect, useState } from 'react'
import { API } from '../api/api'

export default function Attendance() {
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0,10))
  const [students, setStudents] = useState([])
  const [attendanceMap, setAttendanceMap] = useState({}) 

  useEffect(() => { loadClasses(); loadStudents(); }, [])
  useEffect(() => { if (selectedClass) loadAttendance(); }, [selectedClass, date])

  const loadClasses = async () => {
    try {
      const res = await API.get('/api/classrooms')
      setClasses(res.data || [])
      if (res.data && res.data.length && !selectedClass) setSelectedClass(res.data[0].id)
    } catch (err) { alert('Failed to load classes') }
  }

  const loadStudents = async () => {
    try {
      const res = await API.get('/api/students')
      setStudents(res.data || [])
    } catch (err) { alert('Failed to load students') }
  }

  const loadAttendance = async () => {
    try {
      const res = await API.get(`/api/attendance/class/${selectedClass}?date=${date}`)
      const map = {}; // Semicolon fixed!
      (res.data || []).forEach(a => {
        if (a.student && a.student.id) map[a.student.id] = a
      })
      setAttendanceMap(map)
    } catch (err) {
      console.error(err)
      setAttendanceMap({})
    }
  }

  const mark = async (studentId, status) => {
    try {
      await API.post('/api/attendance', {
        studentId: String(studentId),
        classroomId: String(selectedClass),
        date,
        status
      })
      await loadAttendance()
    } catch (err) { alert('Mark failed') }
  }

  const classStudents = students.filter(s => s.classroom && Number(s.classroom.id) === Number(selectedClass))
  const presentCount = classStudents.filter(s => attendanceMap[s.id] && attendanceMap[s.id].status === 'PRESENT').length
  const absentCount = classStudents.filter(s => attendanceMap[s.id] && attendanceMap[s.id].status === 'ABSENT').length

  return (
    <div className="app-wrapper">
      <h2 className="attendify-header">Take Attendance</h2>

      <div className="card">
        <h3>Select Class & Date</h3>
        <label style={{fontWeight:'bold', marginRight: '10px'}}>Class:</label>
        <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
          <option value="">-- Select Class --</option>
          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <label style={{fontWeight:'bold', margin: '0 10px 0 20px'}}>Date:</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <div className="card">
        <h3>Student List</h3>
        <table>
          <thead><tr><th>Roll</th><th>Name</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {classStudents.map(s => {
               const status = attendanceMap[s.id] ? attendanceMap[s.id].status : 'Not Marked';
               return (
                <tr key={s.id}>
                  <td>{s.roll}</td>
                  <td>{s.name}</td>
                  <td style={{fontWeight: 'bold', color: status === 'PRESENT' ? 'green' : status === 'ABSENT' ? 'red' : 'black'}}>
                    {status}
                  </td>
                  <td>
                    <button className="present" onClick={() => mark(s.id, 'PRESENT')}>Present</button>
                    <button className="absent" onClick={() => mark(s.id, 'ABSENT')}>Absent</button>
                  </td>
                </tr>
              )
            })}
            {classStudents.length === 0 && <tr><td colSpan="4">No students found</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="card" style={{backgroundColor: '#ede7f6', borderLeft: '5px solid #4b0082'}}>
        <h3>Summary</h3>
        <p>Total Students: <strong>{classStudents.length}</strong></p>
        <p>Present: <strong style={{color: 'green'}}>{presentCount}</strong></p>
        <p>Absent: <strong style={{color: 'red'}}>{absentCount}</strong></p>
      </div>
    </div>
  )
}