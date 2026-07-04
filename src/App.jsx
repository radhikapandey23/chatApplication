import React, { useEffect, useState } from 'react'
import SideBar from './Component/SideBar'
import ChatWindow from './Component/ChatWindow'
import './App.css'
import axios from 'axios'

const App = () => {
  const [users, setUser] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchdata()
  }, [])
  const fetchdata = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users")
      setUser(res.data)
      setSelectedUser(res.data[0])
    } catch (error) {
      console.log(error)
    }
  }
  const filteredUser = users.filter((user) => {
    return user.name.toLowerCase().includes(search.toLowerCase())
  })
  return (
    <>
      <div className='container'>
        <SideBar
          users={filteredUser}
          search={search}
          setSearch={setSearch}
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />
        <ChatWindow
          selectedUser={selectedUser}
        />
      </div>
    </>
  )
}

export default App