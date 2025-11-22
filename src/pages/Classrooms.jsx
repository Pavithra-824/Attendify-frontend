import React, { useState, useEffect } from 'react'
import { API, getErrorMessage } from '../api/api'

export default function Classrooms() {
  const [list, setList] = useState([])
  const [name, setName] = useState('')
  const [year, setYear] = useState('')
  const [section, setSection] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const res = await API.get('/api/classrooms')
      setList(res.data || [])
    } catch (err) {
      alert('Failed to load classrooms: ' + getErrorMessage(err))
    } finally { setLoading(false) }
  }

  const create = async () => {
    if (!name.trim()) return alert('Enter class name')
    try {
      await API.post('/api/classrooms', { name, year, section })
      setName(''); setYear(''); setSection('')
      load()
    } catch (err) {
      alert('Create failed: ' + getErrorMessage(err))
    }
  }

  const remove = async (id) => {
    if (!window.confirm('Delete class and its students?')) return
    try {
      await API.delete(`/api/classrooms/${id}`)
      load()
    } catch (err) {
      alert('Delete failed: ' + getErrorMessage(err))
    }
  }

  return (
    <div className="app-wrapper">
      <h2 className="attendify-header">Manage Classrooms</h2>

      {/* Card 1: Add Class */}
      <div className="card">
        <h3>Create New Class</h3>
        <input placeholder="Class Name (e.g. CSE-A)" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Year (e.g. Third Year)" value={year} onChange={e => setYear(e.target.value)} />
        <input placeholder="Section (e.g. A)" value={section} onChange={e => setSection(e.target.value)} />
        <br />
        <button onClick={create}>Add Class</button>
      </div>

      {/* Card 2: List Classes */}
      <div className="card">
        <h3>Existing Classes</h3>
        {loading ? <p>Loading...</p> : (
          <table>
            <thead><tr><th>Name</th><th>Year</th><th>Section</th><th>Action</th></tr></thead>
            <tbody>
              {list.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.year}</td>
                  <td>{c.section}</td>
                  <td>
                    <button className="btn-delete" onClick={() => remove(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {list.length === 0 && <tr><td colSpan="4">No classes found</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}