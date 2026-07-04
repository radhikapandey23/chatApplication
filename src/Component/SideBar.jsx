import React from 'react'
import '../Style/SideBar.css'

const SideBar = ({ users, search, setSearch, selectedUser, setSelectedUser }) => {
    return (
        <div className='sidebar'>
            <div className='profile'>
                <img src="https://i.pravatar.cc/100" alt="profile" className='profile-img' />
                <h3>john</h3>
            </div>
            <div className='search-box'>
                <input type="text"
                    placeholder='Search...'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}

                />
            </div>
            <div className='user-list'>
                {users.map((user) => {
                    return (
                        <div key={user.id}
                            className={`user-card ${selectedUser?.id === user.id ? "active" : ""}`}
                            onClick={() => setSelectedUser(user)}

                        >
                            <img src={`https://i.pravatar.cc/150?img=${user.id}`} alt={user.name} className='user-avtar' />
                            <div className='user-info'>
                                <h4>{user.name}</h4>
                                <p>{user.email}</p>
                            </div>

                            <span className='online'></span>
                        </div>

                    )
                })}
            </div>
        </div>
    )
}

export default SideBar