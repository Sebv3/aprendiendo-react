import { useState } from 'react'
import './App.css'
import { XFollowCard } from './XFollowCard.jsx'

const users = [
    {
        userName: 'midudev',
        name: 'Miguel Angel Duran',
        isFollowing: true
    },
    {
        userName: 'ragnar',
        name: 'Ragnar Lothbrok',
        isFollowing: false
    },
    {
        userName: 'elonmusk',
        name: 'Elon Musk',
        isFollowing: true
    },
    {
        userName: 'donaldtrump',
        name: 'Donald J. Trump',
        isFollowing: true
    }
]

export function App() {
    return (
        <section className='App'>
            {
                users.map(({ userName, name, isFollowing }) => (
                    <XFollowCard
                        key={userName} 
                        userName={userName}
                        initialIsFollowing={isFollowing}>
                        {name}
                    </XFollowCard>

                ))
            }
        </section>
    )
}