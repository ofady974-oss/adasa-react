import React from 'react'
import "./BlogDetails.css"
import { Link, useParams } from 'react-router-dom'
import BlogDetailsData from './BlogDetailsData';
import data from "../../assets/posts.json"
import RelatedArticles from './../RelatedArticles/RelatedArticles';
import "../../media.css"

export default function BlogDetails() {
    const { slug } = useParams()
    const posts = data.posts

    const clickedCard = posts.find((el) => {
        return el.slug === slug
    })

    let { image, category, date, readTime, title, author } = clickedCard




    return (
        <>
            <section id="BlogDetails" className="pt-5 mt-4 bg-black">
                <div className="overflow-hidden">
                    <div className="DetailsPhoto position-relative">
                        <img src={image} alt="failed to load..." className="BlogDetailedPhoto w-100 h-100" />
                        <div className="DetailsPath text-white position-absolute d-flex gap-3 align-items-center px-3 py-2 rounded-pill border border-1 border-secondary small">
                            <Link to="/" className="text-white text-opacity-75"><i className="fa-solid fa-home"></i></Link>
                            <i className="fa-solid fa-chevron-left small text-secondary"></i>
                            <Link to="/blog" className="text-white text-opacity-75 fw-medium text-decoration-none">المدونة</Link>
                            <i className="fa-solid fa-chevron-left small text-secondary"></i>
                            <span className="text-orange fw-medium">{category}</span>
                        </div>
                        <div className="DetailedAbout position-absolute text-end d-flex flex-column">
                            <div className="d-flex align-items-center justify-content-start gap-3 mb-3">
                                <Link to={`/blog?category=${category}`} className="bg-orange px-3 py-2 rounded-pill text-white fw-bold text-decoration-none small">{category}</Link>
                                <span className="small text-white text-opacity-75"><i className="fa-regular fa-calendar"></i> {date}</span>
                                <span className="small text-white text-opacity-75"><i className="fa-regular fa-clock"></i> {readTime}</span>
                            </div>
                            <h1 className="articles-name text-white mb-3">{title}</h1>
                            <div className="px-3 py-2 rounded-4 bg-dark bg-opacity-50 border border-1 border-secondary border-opacity-50 w-fit-content d-flex align-items-center justify-content-start gap-2">
                                <img src={author.avatar} alt="failed to load ..." className="size-55 rounded-circle border border-4 border-danger border-opacity-25" />
                                <div className="d-flex flex-column">
                                    <span className="text-white fw-medium">{author.name}</span>
                                    <span className="text-secondary fw-medium">{author.role}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container py-4">
                    <BlogDetailsData data={clickedCard.content} author={author} readTime={readTime} date={date} />
                </div>
                <RelatedArticles clickedCard={clickedCard} />
            </section>
        </>
    )
}
