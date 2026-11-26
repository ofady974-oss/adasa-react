import React, { useState } from 'react'
import "./RelatedArticles.css"
import { Link } from 'react-router-dom'
import RelatedArticlesCard from './RelatedArticlesCard';
import data from "../../assets/posts.json"

export default function RelatedArticles({ clickedCard }) {
    const posts = data.posts
    const filteredCategories = posts.filter((el) => el.category === clickedCard.category && el.id !== clickedCard.id).slice(0, 3)



    return (
        <>
            <div className="py-5">
                <div className="container">
                    <div className="d-flex align-items-center justify-content-between mb-4">
                        <div className="d-flex gap-3 align-items-center">
                            <span className="tags-icon border-1 d-flex align-items-center justify-content-center size-45 fs-5 rounded-4"><i className="fa-solid fa-images text-orange"></i></span>
                            <div>
                                <h2 className="fw-bold text-white fs-4 m-0">مقالات قد تعجبك</h2>
                                <p className="text-secondary small m-0">استكشف المزيد من المحتوى المميز</p>
                            </div>
                        </div>
                        <Link to="/blog" className="show-all-articles btn px-3 py-2 text-orange d-flex align-items-center gap-2 fw-bold wsnowrap"><span>عرض الكل</span> <i className="fa-solid fa-arrow-left-long"></i></Link>
                    </div>
                    <div className="row g-4">
                        {filteredCategories.map((el) => <RelatedArticlesCard key={el.id} data={el} />)}
                    </div>
                </div>
            </div>
        </>
    )
}
