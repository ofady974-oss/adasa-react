import React from 'react'
import "./LatestArticles.css"
import { Link } from 'react-router-dom'

export default function LatestArticlesCard({ data }) {

    const { author, category, content, date, excerpt, featured, id, image, readTime, slug, tags, title } = data


    return (
        <>
            <div className="col-12 col-md-6 col-lg-4 d-flex">
                <Link to={`/blog/${slug}`} className="latest-article-card rounded-4 border border-secondary border-1 border-opacity-10 d-flex flex-column overflow-hidden text-decoration-none bg-dark bg-opacity-25">
                    <div className="overflow-hidden position-relative">
                        <img src={image} alt="latest card image" className="latest-card-image w-100" />
                        <div className="latest-card-category position-absolute rounded-pill bg-dark text-white px-2 py-1 small">{category}</div>
                    </div>
                    <div className="p-4">
                        <div className="d-flex gap-3 mb-3">
                            <span className="text-secondary small d-flex gap-1 align-items-center"> <i className="fa-solid fa-clock"></i><span>{readTime}</span></span>
                            <span className="text-secondary small">{date}</span>
                        </div>
                        <h3 className="text-white fs-4 fw-bold mb-3">{title}</h3>
                        <p className="text-secondary small mb-4">{excerpt}</p>
                        <div className="border-top border-1 border-secondary border-opacity-25 pt-4 d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center gap-2">
                                <img src={author.avatar} alt="latest card author image" className="latest-avatar rounded-circle border border-1 border-secondary" />
                                <div className="d-flex flex-column">
                                    <span className="small text-white fw-bold">{author.name}</span>
                                    <span className="text-secondary latest-author-position">{author.role}</span>
                                </div>
                            </div>
                            <div className="size-3 rounded-circle d-flex align-items-center justify-content-center">
                                <i className="fa-solid fa-chevron-left small text-orange"></i>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </>
    )
}
