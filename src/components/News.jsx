import NewsCard from './NewsCard'
import { useEffect, useState } from 'react'

const News = () => {
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const url =
            'https://newsapi.org/v2/top-headlines?country=us&apiKey=0806c273239c4bd99f2a48192c515dfb'

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setArticles(data.articles || [])
                setLoading(false)
            })
            .catch((error) => {
                console.error('Error fetching news:', error)
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <p>Loading news...</p>
    }

    if (!articles.length) {
        return <p>No news available.</p>
    }

    return (
        <>
            <div className="container text-center mt-4">
                <h2>News Page</h2>
            </div>
            <div className="cardContainer container d-flex justify-content-center">
                <NewsCard articles={articles} />
            </div>
            <div className="nextPreviousbtnContainer">
                <button className="btn btn-primary">Previous</button>
                <button className="btn btn-primary">Next</button>
            </div>
        </>
    )
}

export default News