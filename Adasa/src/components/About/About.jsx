import React from 'react'
import "./About.css"
import RateUs from '../RateUs/RateUs'
import OurTeam from '../OurTeam/OurTeam'
import ContactUs from './../ContactUs/ContactUs';

export default function About() {
    return (
        <>
            <section id="About" className="py-5 mt-5">
                <div className="container py-5">
                    <div className="d-flex flex-column justify-content-center align-items-center text-center">
                        <span className="greeting py-2 px-3 rounded-pill text-orange">من نحن</span>
                        <h1 className="articles-name text-white mb-4">مهمتنا هيا <span className="text-orange">الإعلام والإلهام</span></h1>
                        <p className="text-secondary mb-5 w-75 fs-5">مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.</p>
                        <div className="about-statics mt-3 row">
                            <div className="col-6 col-md-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border px-3 py-4 gap-0 rounded-5 w-100">
                                    <i className="fa-solid fa-users fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">+2 مليون</span>
                                    <span className="text-secondary small ">قارئ شهريا</span>
                                </div>
                            </div>
                            <div className="col-6 col-md-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border px-3 py-4 gap-0 rounded-5">
                                    <i className="fa-solid fa-newspaper fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">+500</span>
                                    <span className="text-secondary small ">مقالة منشورة</span>
                                </div>
                            </div>
                            <div className="col-6 col-md-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border px-3 py-4 gap-0 rounded-5">
                                    <i className="fa-solid fa-pen-nib fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">+50</span>
                                    <span className="text-secondary small ">كاتب خبير</span>
                                </div>
                            </div>
                            <div className="col-6 col-md-3 p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border px-3 py-4 gap-0 rounded-5">
                                    <i className="fa-solid fa-book-open fs-4 fw-bold text-orange"></i>
                                    <span className="fs-3 fw-bold text-orange">+15</span>
                                    <span className="text-secondary small ">تصنيف</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <RateUs />
            <OurTeam />
            <ContactUs />
        </>
    )
}
