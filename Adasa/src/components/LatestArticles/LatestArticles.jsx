import React from 'react'
import "./LatestArticles.css"
import data from "../../assets/posts.json"
import LatestArticlesCard from './LatestArticlesCard'
import { Link } from 'react-router-dom'

export default function LatestArticles() {
    const posts = data.posts.slice(0, 3)


    return (
        <>
            <section id="latest-articles" className="py-5">
                <div className="container my-5">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-4">
                        <div>
                            <div className="latest-title text-orange w-fit-content px-3 py-2 rounded-pill fw-bold mb-3">الأحدث</div>
                            <h2 className="articles-name text-white fw-bold mb-3">أحدث المقالات</h2>
                            <p className="text-secondary">محتوى جديد طازج من المطبعة</p>
                        </div>
                        <Link to="/blog" className="show-all-articles btn px-3 py-2 text-orange d-flex align-items-center gap-2 fw-bold"><span>عرض جميع المقالات</span> <i className="fa-solid fa-arrow-left-long"></i></Link>
                    </div>
                    <div className="row g-4">
                        {posts.map((el) => (
                            <LatestArticlesCard key={el.id} data={el} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
