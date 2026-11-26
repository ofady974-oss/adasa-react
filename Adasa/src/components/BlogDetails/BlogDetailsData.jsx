import React from 'react'
import "./BlogDetails.css"
import { Link } from 'react-router-dom'
import ReactMarkdown from "react-markdown";

export default function BlogDetailsData({ data, author, readTime, date }) {


    const headings = data.split("\n").filter(el => el.startsWith("##")).map((el, index) => ({ title: el.replace("##", "").trim(), id: `section-${index}`, }));





    return (
        <>
            <div className="row overflow-visible pb-5 border-bottom border-1 border-secondary border-opacity-25 ">
                <div className="col-12 col-lg-9">
                    <div className="inner">
                        <div className="Detailed-p w-100 p-3 rounded-3 mb-4">
                            <p className="mb-0 text-opacity-75 text-white">"اكتشف تقنيات احترافية لتصوير بورتريهات تعبيرية تكشف عن شخصية الموضوع الحقيقية."</p>
                        </div>
                        <ReactMarkdown
                            components={{
                                h2: ({ children }) => {
                                    const index = headings.findIndex(h => h.title === children);
                                    const id = index !== -1 ? `section-${index}` : undefined;
                                    return (
                                        <div id={id} className="d-flex gap-3 align-items-center scroll-mt-5 scroll-mt-5 mb-3">
                                            <span className="detailed-topic-icon d-inline-block rounded-2 d-flex align-items-center justify-content-center size-3">
                                                <i className="fa-solid fa-camera text-orange fs-3"></i>
                                            </span>
                                            <h2 className="text-white mb-0 fw-bold BlogDetailedHeading fs-4">
                                                {children}
                                            </h2>
                                        </div>
                                    );
                                },
                                p: ({ children }) => (
                                    <p className="small text-white text-opacity-75 mt-2 mb-5 BlogDetailedP">
                                        {children}
                                    </p>
                                ),
                            }}
                        >
                            {data}
                        </ReactMarkdown>
                        <div className="d-flex flex-column justify-content-start">
                            <div className="card bg-transparent">
                                <div className="inner bg-dark bg-opacity-25 p-4 rounded-4 border border-1 border-secondary border-opacity-50">
                                    <div className="d-flex gap-3 align-items-center">
                                        <span className="tags-icon border-1 d-flex align-items-center justify-content-center size-35 rounded-3"><i className="fa-solid fa-tags text-orange"></i></span>
                                        <span className="text-white fw-bold">الوسوم</span>
                                    </div>
                                    <div className="row gap-1 gap-md-2 mt-4 align-items-center">
                                        <span className="col-6 w-fit-content col-md-4 px-3 py-2 rounded-pill text-white border border-dark border-1 bg-dark bg-opacity-50 small">#بورتريه</span>
                                        <span className="col-6 w-fit-content col-md-4 px-3 py-2 rounded-pill text-white border border-dark border-1 bg-dark bg-opacity-50 small">#تصوير أشخاص</span>
                                        <span className="col-6 w-fit-content col-md-4 px-3 py-2 rounded-pill text-white border border-dark border-1 bg-dark bg-opacity-50 small">#إضاءة طبيعية</span>
                                    </div>
                                </div>
                            </div>
                            <div className="card bg-transparent mt-3">
                                <div className="inner bg-dark bg-opacity-25 p-4 rounded-4 border border-1 border-secondary border-opacity-50 d-flex justify-content-between align-items-center">
                                    <div className="d-flex gap-3 align-items-center">
                                        <span className="tags-icon border-1 d-flex align-items-center justify-content-center size-35 rounded-3"><i className="fa-solid fa-tags text-orange"></i></span>
                                        <span className="text-white fw-bold">الوسوم</span>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <a className="shareDetailed d-flex align-items-center justify-content-center size-35 rounded-3 text-decoration-none text-white text-opacity-50 bg-dark border border-1 border-secondary border-opacity-75"><i className="fa-brands fa-x-twitter"></i></a>
                                        <a className="shareDetailed d-flex align-items-center justify-content-center size-35 rounded-3 text-decoration-none text-white text-opacity-50 bg-dark border border-1 border-secondary border-opacity-75"><i className="fa-brands fa-linkedin"></i></a>
                                        <a className="shareDetailed d-flex align-items-center justify-content-center size-35 rounded-3 text-decoration-none text-white text-opacity-50 bg-dark border border-1 border-secondary border-opacity-75"><i className="fa-brands fa-whatsapp"></i></a>
                                        <a className="shareDetailed d-flex align-items-center justify-content-center size-35 rounded-3 text-decoration-none text-white text-opacity-50 bg-dark border border-1 border-secondary border-opacity-75"><i className="fa-solid fa-link"></i></a>
                                    </div>
                                </div>
                            </div>

                            <div className="card bg-transparent my-3">
                                <div className="inner bg-dark bg-opacity-25 p-4 rounded-4 border border-1 border-secondary border-opacity-50 d-flex flex-column flex-md-row align-items-center gap-3 align-items-start justify-content-start">
                                    <img src={author.avatar} alt="failed to load..." className="size-100 rounded-3 border border-4 border-opacity-25 border-danger" />
                                    <div className="d-flex flex-column align-items-center align-items-md-start">
                                        <span className="text-orange">كاتب المقال</span>
                                        <h3 className="text-white fw-bold fs-5 mt-2 mb-0">{author.name}</h3>
                                        <p className="text-secondary mb-2">{author.role}</p>
                                        <p className="text-secondary text-center text-md-start">مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
                <div className="col-12 col-lg-3 Detailed-sidebar position-sticky d-flex flex-column gap-4">
                    <div className="article-content-card">
                        <div className="inner d-flex flex-column">
                            <div className="bg-dark bg-opacity-50 p-4 rounded-4 border border-1 border-secondary border-opacity-50 d-flex flex-column">
                                <div className="d-flex gap-3 align-items-center mb-4">
                                    <span className="Detailed-article-content-icon size-35 border border-1 border-danger border-opacity-25  d-inline-block d-flex align-items-center justify-content-center rounded-3"><i className="fa-solid fa-list text-orange"></i></span>
                                    <h3 className="text-white fw-medium fs-6 mb-0">محتويات المقال</h3>
                                </div>
                                <div className="d-flex flex-column gap-2">
                                    {headings.map((el, index) => (
                                        <a key={el.id} href={`#section-${index}`} className="contentIncludedTopic d-flex gap-3 p-2 text-decoration-none align-items-center rounded-3">
                                            <span className="contentIncludedTopicIcon size-3 bg-dark rounded-3 text-white text-opacity-50 d-flex align-items-center justify-content-center small">{index + 1}</span>
                                            <span className="text-white text-opacity-50 small">{el.title}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="realTime-Card">
                        <div className="inner p-3 rounded-4 bg-dark bg-opacity-50 border border-1 border-secondary border-opacity-25 d-flex align-items-center justify-content-center gap-4">
                            <div className="d-flex flex-column justify-content-center align-items-center bg-dark p-3 rounded-4 text-center">
                                <i className="fa-regular fa-clock text-orange fw-medium fs-5 mb-2"></i>
                                <p className="mb-0 fw-bold fs-6 text-white">{readTime} </p>
                                <span className="text-secondary">وقت القراءة</span>
                            </div>
                            <div className="d-flex flex-column justify-content-center align-items-center bg-dark p-3 rounded-4">
                                <i className="fa-regular fa-calendar text-orange fw-medium fs-5 mb-2"></i>
                                <p className="mb-0 fw-bold fs-6 text-white">{date}</p>
                                <span className="text-secondary">تاريخ النشر</span>
                            </div>
                        </div>
                    </div>
                    <div className="discover-card">
                        <div className="inner p-4 rounded-4 d-flex flex-column justify-content-center align-items-center text-center">
                            <span className="discover-icon d-flex align-items-center justify-content-center d-inline-block rounded-4 mb-3"><i className="fa-solid fa-envelope text-orange fs-4"></i></span>
                            <span className="text-white fw-bold mb-2">لا تفوّت جديدنا</span>
                            <p className="text-secondary small mb-2">اشترك للحصول على أحدث المقالات</p>
                            <Link to="/blog" className="text-decoration-none bg-orange text-white px-3 py-2 rounded-3 w-100">تصفح المزيد</Link>
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
}
