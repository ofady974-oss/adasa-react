import { Link } from 'react-router-dom';
import React, { useState } from 'react'
import "./Articles.css"

export default function ArticleCard({ data }) {

    const { author, category, content, date, excerpt, id, image, readTime, title, slug } = data


    return (
        <Link className="text-decoration-none" to={`/blog/${slug}`}>
            <div className="articles-card d-flex flex-column flex-md-row rounded-5 overflow-hidden mb-5 border border-1 border-secondary border-opacity-25">
                <div className="col-12 col-md-6 overflow-hidden d-flex position-relative articles-card-height">
                    <img src={image} alt="card image" className="card-image" />
                    <div className="photo-star bg-orange position-absolute text-white rounded-pill fw-bold"><i className="fa-solid fa-star ms-2"></i>مميز</div>
                </div>
                <div className="col-12 col-md-6 p-4 bg-dark bg-opacity-25 d-flex flex-column justify-content-center ">
                    <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="card-title text-orange small text-orange py-1 px-3 rounded-pill">{category}</span>
                        <span className="text-secondary">{readTime}</span>
                    </div>
                    <h2 className="mb-3 text-white fw-bold fs-4">{title}</h2>
                    <p className="text-secondary pb-2 pb-md-5">{excerpt}</p>
                    <div className="d-flex pt-0 pt-md-5 justify-content-between">
                        <div className="d-flex align-items-start gap-2">
                            <div className="position-relative">
                                <img src={author.avatar} alt="card image" className="author-avatar rounded-circle border border-3 border-dark border-opacity-50" />
                                <div className="activeAuthor position-absolute rounded-circle border border-2 border-dark border-opacity-25"></div>
                            </div>
                            <div className="d-flex flex-column">
                                <p className="text-white fw-bold mb-0">{author.name}</p>
                                <p className="card-date text-secondary">{date}</p>
                            </div>
                        </div>
                        <span className="read-article text-orange d-flex align-items-center gap-2"><span>اقرأ المقال</span> <i className="fa-solid fa-arrow-left-long"></i></span>
                    </div>
                </div>
            </div>
        </Link>
    )
}