import React from 'react'
import "./RateUs.css"
export default function RateUs() {
    return (
        <>
            <section id="RateUs" className="py-5 border-top border-1 border-secondary border-opacity-25">
                <div className="container py-5">
                    <div className="d-flex flex-column justify-content-center align-items-center">
                        <h2 className="fw-bold text-white d-flex align-items-center gap-4 mb-2 fs-1"> <div className="rateBorder"></div> قيمنا <div className="rateBorder"></div> </h2>
                        <p className="text-secondary fs-5 mb-5">المبادئ التي توجه كل ما نقوم بإنشائه</p>
                        <div className="RateUs-Cards mt-3 row w-100">
                            <div className="col-6 col-lg-3 RateUs-card p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-4 gap-0 rounded-4">
                                    <i className="fa-solid fa-bullseye fs-1 fw-bolder text-orange mb-3"></i>
                                    <h3 className="fs-5 fw-bold text-white">الجودة أولاً</h3>
                                    <span className="text-secondary small">محتوى مدروس ومكتوب بخبرة</span>
                                </div>
                            </div>
                            <div className="col-6 col-lg-3 RateUs-card p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-4 gap-0 rounded-4">
                                    <i className="fa-solid fa-bolt fs-1 fw-bolder text-orange mb-3"></i>
                                    <h3 className="fs-5 fw-bold text-white">تركيز عملي</h3>
                                    <span className="text-secondary small">أمثلة واقعية يمكنك تطبيقها اليوم</span>
                                </div>
                            </div>
                            <div className="col-6 col-lg-3 RateUs-card p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-4 gap-0 rounded-4">
                                    <i className="fa-solid fa-handshake fs-1 fw-bolder text-orange mb-3"></i>
                                    <h3 className="fs-5 fw-bold text-white">المجتمع</h3>
                                    <span className="text-secondary small">تعلم مع آلاف المصورين</span>
                                </div>
                            </div>
                            <div className="col-6 col-lg-3 RateUs-card p-2">
                                <div className="inner d-flex flex-column align-items-center bg-dark bg-opacity-50 border-secondary border-1 border-opacity-25 border p-4 px-2 gap-0 rounded-4">
                                    <i className="fa-solid fa-arrows-rotate fs-1 fw-bolder text-orange mb-3"></i>
                                    <h3 className="fs-5 fw-bold text-white">دائماً محدث</h3>
                                    <span className="text-secondary small">أحدث الاتجاهات وأفضل الممارسات</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}
