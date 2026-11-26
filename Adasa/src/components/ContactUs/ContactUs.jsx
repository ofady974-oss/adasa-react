import React from 'react'
import "./ContactUs.css"
import { Link } from 'react-router-dom'


export default function ContactUs() {
    return (
        <>
            <section id="ContactUs" className="bg-orange py-5">
                <div className="container py-5">
                    <div className="d-flex flex-column justify-content-center align-items-center text-center">
                        <h2 className="text-white fs-1 fw-bold mb-3">لديك أسئلة؟ دعنا نتحدث!</h2>
                        <p className="text-white px-md-5 mb-4">نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.</p>
                        <div className="row flex-column flex-md-row align-items-center justify-content-center gap-2 gap-md-4 w-100">
                            <a href="mailto:Adasa@gmail.com" className="col-12 col-md-3 contactUsBtn text-decoration-none text-white bg-black px-4 py-3 rounded-3"><i className="fa-solid fa-envelope"></i> تواصل معنا </a>
                            <Link to="/blog" className="col-12 col-md-3 exploreOurPage text-decoration-none text-white border border-1 border-white px-4 py-3 rounded-3 fw-bold">تصفح المقالات</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
