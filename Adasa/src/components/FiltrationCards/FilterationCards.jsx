import React, { useEffect, useState } from 'react'
import "./FilterationCards.css"
import { Link, NavLink, useSearchParams } from 'react-router-dom';
import data from "../../assets/posts.json"
import LatestArticlesCard from './../LatestArticles/LatestArticlesCard';
import "../LatestArticles/LatestArticles.css"
import FilterationVerticalCards from './FilterationVerticalCards';

export default function FilterationCards() {


    const posts = data.posts
    const [activeFilter, setActiveFilter] = useState('جميع المقالات')
    const [activeDisplay, setActiveDisplay] = useState('عرض شبكي')
    const [searchInput, setSearchInput] = useState('')
    const finalPosts = posts.filter((el) => {
        const matchesSearch =
            el.title.toLowerCase().includes(searchInput.toLowerCase())
        const matchesCategory =
            activeFilter === 'جميع المقالات' || el.category === activeFilter
        return matchesSearch && matchesCategory
    })
    const [searchParams, setSearchParams] = useSearchParams()
    const category = searchParams.get('category')

    useEffect(() => {
        if (category) {
            setActiveFilter(category)
        }
    }, [])


    return (
        <>
            <section id="filterationCards">
                <div className="filteration z-2 py-3 border-bottom border-1 border-secondary border-opacity-25 position-sticky">
                    <div className="container d-flex flex-wrap flex-column flex-lg-row gap-3 gap-lg-0 w-100 justify-content-center align-items-center">
                        <div className="position-relative d-flex align-items-center ms-lg-auto">
                            <input value={searchInput} onChange={(e) => { setSearchInput(e.target.value) }} id="searchInput" type="text" className="w-100 bg-dark rounded-3 border border-1 border-dark py-2 pe-5 ps-5 text-white" placeholder=" ابحث في المقالات..." />
                            <i className="search-icon fa-solid fa-search position-absolute text-secondary"></i>
                        </div>
                        <ul className="filterBtns row gap-2 w-fit-content list-unstyled p-0 align-items-center mb-0 justify-content-center">
                            <li className="col-6 col-md-3 w-fit-content p-0"><button onClick={() => { setActiveFilter('جميع المقالات') }} className={`rounded-3 bg-secondary bg-opacity-25 text-white border border-1 border-secondary border-opacity-25 fw-medium text-opacity-75 ${activeFilter === 'جميع المقالات' ? 'active' : ''}`}>جميع المقالات</button></li>
                            <li className="col-6 col-md-3 w-fit-content p-0"><button onClick={() => { setActiveFilter('إضاءة') }} className={`rounded-3 bg-secondary bg-opacity-25 text-white border border-1 border-secondary border-opacity-25 fw-medium text-opacity-75 ${activeFilter === 'إضاءة' ? 'active' : ''}`}>إضاءة</button></li>
                            <li className="col-6 col-md-3 w-fit-content p-0"><button onClick={() => { setActiveFilter('بورتريه') }} className={`rounded-3 bg-secondary bg-opacity-25 text-white border border-1 border-secondary border-opacity-25 fw-medium text-opacity-75 ${activeFilter === 'بورتريه' ? 'active' : ''}`}>بورتريه</button></li>
                            <li className="col-6 col-md-3 w-fit-content p-0"><button onClick={() => { setActiveFilter('مناظر طبيعية') }} className={`rounded-3 bg-secondary bg-opacity-25 text-white border border-1 border-secondary border-opacity-25 fw-medium text-opacity-75 ${activeFilter === 'مناظر طبيعية' ? 'active' : ''}`}>مناظر طبيعية</button></li>
                            <li className="col-6 col-md-3 w-fit-content p-0"><button onClick={() => { setActiveFilter('تقنيات') }} className={`rounded-3 bg-secondary bg-opacity-25 text-white border border-1 border-secondary border-opacity-25 fw-medium text-opacity-75 ${activeFilter === 'تقنيات' ? 'active' : ''}`}>تقنيات</button></li>
                            <li className="col-6 col-md-3 w-fit-content p-0"><button onClick={() => { setActiveFilter('معدات') }} className={`rounded-3 bg-secondary bg-opacity-25 text-white border border-1 border-secondary border-opacity-25 fw-medium text-opacity-75 ${activeFilter === 'معدات' ? 'active' : ''}`}>معدات</button></li>
                        </ul>
                    </div>
                </div>
                <div className="container">
                    <div className="py-5">
                        <div className="d-flex justify-content-between align-items-center  mb-5">
                            <span className="text-secondary fw-medium small"> عرض <span className="text-white fw-bold">{finalPosts.length}</span> مقالات {activeFilter === 'جميع المقالات' ? '' : <span className="text-orange fw-bold">في {activeFilter}</span>}</span>
                            <div className="d-flex">
                                <div className="displayBtns bg-dark p-1 rounded-3 d-flex gap-0">
                                    <button onClick={() => { setActiveDisplay('عرض شبكي') }} className={`btn text-secondary d-flex align-items-center justify-content-center p-2 ${activeDisplay === 'عرض شبكي' ? 'active' : ''}`} title="عرض شبكي"><i className="fa-solid fa-grip small"></i></button>
                                    <button onClick={() => { setActiveDisplay('عرض قائمة') }} className={`btn text-secondary d-flex align-items-center justify-content-center p-2 ${activeDisplay === 'عرض قائمة' ? 'active' : ''}`} title="عرض قائمة"><i className="fa-solid fa-bars small"></i></button>
                                </div>
                                {activeFilter === 'جميع المقالات' ? '' : <button onClick={() => { setActiveFilter('جميع المقالات'); setSearchInput('') }} className="wsnowrap btn text-secondary small"> <i className="fa-solid fa-x small"></i> مسح الفلاتر</button>}
                            </div>
                        </div>
                        <div className="row g-4">
                            {
                                finalPosts.length === 0 ? (
                                    <div className="py-5 d-flex flex-column justify-content-center align-items-center text-center">
                                        <div className="bg-icon bg-dark p-4 rounded-circle d-flex justify-content-center align-items-center size-100 mb-4">
                                            <i className="fa-regular fa-face-frown fs-1 text-secondary bg-transparent"></i>
                                        </div>
                                        <h3 className="text-white fw-bold fs-2 mb-3">لا توجد مقالات</h3>
                                        <p className="text-white text-opacity-50 mb-5">حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.</p>
                                        <button onClick={() => { setActiveFilter('جميع المقالات'); setSearchInput('') }} className="text-decoration-none text-white bg-orange px-4 py-3 rounded-pill"> <i className="fa-solid fa-arrows-rotate"></i> إعادة تعيين الفلاتر </button>
                                    </div>
                                ) : (
                                    finalPosts.map((el) => (
                                        activeDisplay === 'عرض شبكي' ? <LatestArticlesCard key={el.id} data={el} /> : <FilterationVerticalCards key={el.id} data={el} />
                                    ))
                                )
                            }
                        </div>
                    </div>
                </div>
            </section >
        </>
    )
}


