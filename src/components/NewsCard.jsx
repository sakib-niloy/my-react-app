const NewsCard = ({ articles }) => {
    return (
        <div className="row g-4">
            {articles.map((article, index) => (
                <div key={article.url || index} className="col-md-4">
                    <div className="card h-100" style={{ width: '100%' }}>
                        <img
                            src={article.urlToImage}
                            className="card-img-top"
                            alt={article.title}
                            style={{ height: '180px', objectFit: 'cover' }}
                        />
                        <div className="card-body">
                            <p className="card-text"><strong>Source:</strong> {article.source.name}</p>
                            <h5 className="card-title">{article.title}</h5>
                            <p className="card-text">{article.description || 'No description available.'}</p>
                            <p className="card-text"><small className="text-muted">{new Date(article.publishedAt).toGMTString()}</small></p>
                            <a href={article.url} className="btn btn-primary" target="_blank" rel="noreferrer">
                                Read more
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default NewsCard