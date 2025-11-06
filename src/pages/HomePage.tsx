import React from 'react'
import DateDisplay from '../components/DateDisplay'

const HomePage: React.FC = () => {
    return (
        <div className="home-page">
            <h1 className="home-page__title">Welcome to Candidate Portal!</h1>
            <div className="home-page__content">
                <DateDisplay />
            </div>
        </div>
    )
}

export default HomePage
