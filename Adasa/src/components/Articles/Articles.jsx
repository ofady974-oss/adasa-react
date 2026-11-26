import React from 'react'
import "./Articles.css"
import { Link, NavLink } from 'react-router-dom'
import data from "../../assets/posts.json"
import ArticleCard from "./ArticleCard"
import "../../media.css"

export default function Articles() {

    const cardData = data.posts

    return (
        <>
            <section id="articles" className="py-5">
                <div className="container">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end gap-4 gap-md-0 mb-5">
                        <div>
                            <div className="articles-title w-fit-content py-2 px-4 small rounded-pill mb-3 fw-bold">مميز</div>
                            <h2 className="articles-name text-white">مقالات مختارة</h2>
                            <p className="text-secondary mt-3 m-0">محتوى منتقى لبدء رحلة تعلمك</p>
                        </div>
                        <Link to="/blog" className="show-all-btn btn px-3 py-2 bg-orange text-white d-flex align-items-center gap-2"><span>عرض الكل</span> <i className="fa-solid fa-chevron-left"></i></Link>
                    </div>
                    {cardData.map((el) => (
                        el.featured ? <ArticleCard key={el.id} data={el} /> : null
                    ))
                    }
                </div>
            </section>
        </>
    )
}
