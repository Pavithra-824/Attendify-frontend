import React, { useState, useEffect } from 'react'
import { API, getErrorMessage } from '../api/api'

export default function Students() {
  const [classes, setClasses] = useState([])
  const [students, setStudents] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [roll, setRoll] = useState('')
  const [name, setName] = useState('')
  const [file, setFile] = useState(null)

  useEffect(() => { loadClasses(); loadStudents(); }, [])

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

  const create = async () => {
    if (!selectedClass) return alert('Select a class')
    if (!roll.trim() || !name.trim()) return alert('Fill roll and name')
    try {
      await API.post('/api/students', { roll, name, classroom: { id: selectedClass } })
      setRoll(''); setName('')
      loadStudents()
    } catch (err) { alert('Add failed: ' + getErrorMessage(err)) }
  }

  const remove = async (id) => {
    if (!window.confirm('Delete student?')) return
    try {
      await API.delete(`/api/students/${id}`)
      loadStudents()
    } catch (err) { alert('Delete failed: ' + getErrorMessage(err)) }
  }

  const onFileChange = (e) => setFile(e.target.files[0])

  const importFile = async () => {
    if (!file) return alert('Choose an .xlsx file')
    if (!selectedClass) return alert('Select a class')
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await API.post(`/api/students/import?classId=${selectedClass}`, form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      alert(`Inserted: ${res.data.inserted || 0}, Skipped: ${res.data.skipped || 0}`)
      setFile(null)
      loadStudents()
    } catch (err) {
      alert('Import failed: ' + getErrorMessage(err))
    }
  }

  const displayed = students.filter(s => s.classroom && (Number(s.classroom.id) === Number(selectedClass)))

  return (
    <div className="app-wrapper">
      <h2 className="attendify-header">Manage Students</h2>

      {/* Selection Card */}
      <div className="card">
        <h3>Select Class</h3>
        <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
          <option value="">-- Select Class --</option>
          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Manual Add Card */}
      <div className="card">
        <h3>Add Student (Manual)</h3>
        <input placeholder="Roll Number" value={roll} onChange={e => setRoll(e.target.value)} />
        <input placeholder="Student Name" value={name} onChange={e => setName(e.target.value)} />
        <br />
        <button onClick={create}>Add Student</button>
      </div>

      {/* Import Card */}
      <div className="card">
        <h3>Bulk Import (.xlsx)</h3>
        <p>Upload Excel file with headers: <strong>rollNumber</strong> and <strong>name</strong></p>
        <input type="file" accept=".xlsx" onChange={onFileChange} style={{border: 'none'}} />
        <button onClick={importFile}>Upload & Import</button>
      </div>

      {/* List Card */}
      <div className="card">
        <h3>Student List</h3>
        <table>
          <thead><tr><th>Roll</th><th>Name</th><th>Class</th><th>Action</th></tr></thead>
          <tbody>
            {displayed.map(s => (
              <tr key={s.id}>
                <td>{s.roll}</td>
                <td>{s.name}</td>
                <td>{s.classroom?.name}</td>
                <td><button className="btn-delete" onClick={() => remove(s.id)}>Delete</button></td>
              </tr>
            ))}
            {displayed.length === 0 && <tr><td colSpan="4">No students in this class</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}