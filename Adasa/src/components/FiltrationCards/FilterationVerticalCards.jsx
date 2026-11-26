import { Link } from 'react-router-dom';
import React, { useState } from 'react'

export default function FilterationVerticalCards({ data }) {

    const { author, category, content, date, excerpt, id, image, readTime, title, slug } = data


    return (
        <Link className="text-decoration-none" to={`/blog/${slug}`}>
            <div className="articles-card w-100 d-flex flex-column flex-md-row rounded-5 overflow-hidden border border-1 border-secondary border-opacity-25">
                <div className="col-12 col-md-3 d-flex overflow-hidden">
                    <img src={image} alt="card image" className="w-100 card-image object-fit-cover" />
                </div>
                <div className="col-12 col-md-9 p-4 bg-dark bg-opacity-25">
                    <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="card-title text-orange small text-orange py-1 px-3 rounded-pill">{category}</span>
                        <span className="text-secondary">{readTime}</span>
                        <span className="text-secondary">{date}</span>
                    </div>
                    <h2 className="card-name mb-3 text-white fw-bold fs-4">{title}</h2>
                    <p className="text-secondary">{excerpt}</p>
                    <div className="d-flex justify-content-between">
                        <div className="d-flex align-items-start gap-2">
                            <div className="position-relative">
                                <img src={author.avatar} alt="card image" className="author-avatar rounded-circle border border-3 border-dark border-opacity-50" />
                                <div className="activeAuthor position-absolute rounded-circle border border-2 border-dark border-opacity-25"></div>
                            </div>
                            <div className="d-flex flex-column">
                                <p className="text-white fw-bold mb-0 fs-6">{author.name}</p>
                                <p className="card-date text-secondary small mb-0">{author.role}</p>
                            </div>
                        </div>
                        <span className="read-article text-orange d-flex align-items-center gap-2"><span>اقرأ المقال</span> <i className="fa-solid fa-arrow-left-long"></i></span>
                    </div>
                </div>
            </div>
        </Link>
    )
}