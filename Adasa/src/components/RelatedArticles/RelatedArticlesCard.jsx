import React from 'react'
import "./RelatedArticles.css"
import { Link } from 'react-router-dom'

export default function RelatedArticlesCard({ data }) {

    let { image, title, category, author, readTime, slug } = data

    return (
        <>
            <Link to={`/blog/${slug}`} className="col-12 col-lg-4 text-decoration-none d-flex">
                <div className="inner Related-card rounded-4 overflow-hidden border border-2 border-secondary border-opacity-25 bg-dark bg-opacity-50">
                    <div className="position-relative overflow-hidden">
                        <img src={image} alt="failed to load.." className="Related-card-image w-100" />
                        <div className="latest-card-category position-absolute rounded-pill bg-orange text-white px-3 py-1 small">{category}</div>
                        <div className="related-image"></div>
                    </div>
                    <div className="p-3">
                        <h3 className="text-white fw-bold fs-6">{title}</h3>
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center justify-content-start gap-2">
                                <img src={author.avatar} alt="" className="rounded-circle w-3" />
                                <span className="text-secondary small">{author.name}</span>
                            </div>
                            <span className="text-secondary small">{readTime}</span>
                        </div>
                    </div>
                </div>
            </Link>
        </>
    )
}
