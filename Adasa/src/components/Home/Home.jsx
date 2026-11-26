import React from 'react'
import "./Home.css"
import { Link, NavLink } from 'react-router-dom'
import Articles from '../Articles/Articles'
import Categories from '../Categories/Categories'
import LatestArticles from '../LatestArticles/LatestArticles'
import Subscription from './../subscription/Subscription';
import "../../media.css"

export default function Home() {
    return (
        <>
            <main id="home" className="pt-5 mt-5">
                <div className="container d-flex flex-column align-items-center justify-content-center text-center pt-5 pt-md-0">
                    <div>
                        <span className="greeting py-2 px-3 rounded-pill text-white">مرحباً بك في عدسة</span>
                        <h1 className="discover-text text-white mb-4">اكتشف <span className="text-orange ">فن</span> <br></br> التصوير الفوتوغرافي</h1>
                        <p className="fs-5 text-secondary mb-5">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
                        <div className="d-flex flex-column flex-md-row gap-2 gap-md-3 justify-content-center mb-5">
                            <Link to="/blog" className="discover-btn text-decoration-none py-3 px-4 rounded-pill bg-orange text-white d-flex gap-1 align-items-center justify-content-center"><span>استكشف المقالات</span> <i className='fa-solid fa-arrow-left-long'></i></Link>
                            <Link to="/about" className="more-btn text-decoration-none py-3 px-4 rounded-pill border border-2 border-secondary border-opacity-25 text-white bg-transparent"><i className="fa-solid fa-circle-info"></i> اعرف المزيد</Link>
                        </div>
                        <div className="d-flex mt-3 flex-wrap align-items-center">
                            <div className="metric-card col-6 col-lg-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-3 gap-0 rounded-5">
                                    <i className="fa-solid fa-newspaper fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">+50</span>
                                    <span className="text-secondary small ">مقالة</span>
                                </div>
                            </div>
                            <div className="metric-card col-6 col-lg-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-3 gap-0 rounded-5">
                                    <i className="fa-solid fa-users fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">+10 الف</span>
                                    <span className="text-secondary small ">قارئ</span>
                                </div>
                            </div>
                            <div className="metric-card col-6 col-lg-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-3 gap-0 rounded-5">
                                    <i className="fa-solid fa-folder-open fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">4</span>
                                    <span className="text-secondary small ">تصنيفات</span>
                                </div>
                            </div>
                            <div className="metric-card col-6 col-lg-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-3 gap-0 rounded-5">
                                    <i className="fa-solid fa-pen-nib fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">6</span>
                                    <span className="text-secondary small ">كاتب</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main >
            <Articles />
            <Categories />
            <LatestArticles />
            <Subscription />
        </>
    )
}
