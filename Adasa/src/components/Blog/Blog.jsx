import React from 'react'
import "./Blog.css"
import FilterationCards from '../FiltrationCards/FilterationCards'


export default function Blog() {
    return (
        <>
            <div id="blog" className="py-5 mt-5">
                <div className="container py-5 d-flex flex-column justify-content-center align-items-center text-center">
                    <div className="blog-title text-orange small px-3 py-2 rounded-pill mb-3 fw-medium"> <i className="fa-solid fa-newspaper"></i> مدونتنا</div>
                    <h1 className="articles-name fw-bold text-white mb-3">استكشف <span className="text-orange">مقالاتنا</span></h1>
                    <p className="text-secondary fs-5">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
                </div>
            </div>
            <FilterationCards />
        </>
    )
}
