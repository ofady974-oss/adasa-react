import React from 'react'
import "./Categories.css"
import { Link } from 'react-router-dom'

export default function CategoriesCard({ data }) {
    const { count, name } = data

    const icons = {
        إضاءة: "fa-gear",
        بورتريه: "fa-user",
        "مناظر طبيعية": "fa-mountain-sun",
        تقنيات: "fa-sliders",
        معدات: "fa-gear"
    }
    return (
        <>
            <Link to={`blog?category=${name}`} className=" col-6 col-lg-3 text-decoration-none">
                <div className="category-card inner bg-dark bg-opacity-50 d-flex justify-content-between align-items-center rounded-4 p-4 border border-1 border-secondary border-opacity-25">
                    <div className="d-flex flex-column align-items-start w-100">
                        <div className="d-flex justify-content-between w-100 align-items-end">
                            <div className="category-icon size d-flex align-items-center justify-content-center text-orange rounded-3 mb-4"><i className={`fa-solid ${icons[name] || "fa-gear"} fs-5`}></i></div>
                            <div className="category-card-arrow-bg size2 d-flex align-items-center justify-content-center rounded-circle">
                                <i className="category-card-arrow fa-solid fa-chevron-left small"></i>
                            </div>
                        </div>
                        <span className="text-white mb-1 fs-5 fw-bold">{name}</span>
                        <span className="text-secondary small">{count} مقالة</span>
                    </div>
                </div>
            </Link >
        </>
    )
}
