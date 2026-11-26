import React, { useState } from 'react'
import "./Footer.css"
import { Link } from 'react-router-dom'

export default function Footer() {

    const [goToCategories, setGoToCategories] = useState('')

    return (
        <>
            <footer id="footer" className="border-top border-secondary border-1 border-opacity-25 pt-5">
                <div className="container">
                    <div className="row gy-5 align-items-start justify-content-between mb-5">
                        <div className="col-12 col-md-6 col-lg-3">
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div className="d-flex align-items-center justify-content-center p-2 px-3 rounded-4 bg-orange"><span className="fs-5 fw-bold text-white">ع</span></div>
                                <span className="text-white fs-5 fw-bold">عدسة</span>
                            </div>
                            <p className="small text-secondary mb-4">مدونة متخصصة في فن التصوير الفوتوغرافي، <br></br> نشارك معكم أسرار المحترفين ونصائح عملية <br></br> لتطوير مهاراتكم.</p>
                            <div className="d-flex gap-3">
                                <a target="blank" href="https://www.instagram.com/ryad_halawany" className="footer-social d-flex align-items-center justify-content-center bg-dark bg-opacity-50 rounded-3 text-decoration-none"><i className="fa-brands fa-instagram fs-5 text-secondary py-1"></i></a>
                                <a target="blank" href="https://github.com/Ryad-Elhalawany" className="footer-social d-flex align-items-center justify-content-center bg-dark bg-opacity-50 rounded-3 text-decoration-none"><i className="fa-brands fa-github fs-5 text-secondary py-1"></i></a>
                                <a target="blank" href="https://www.linkedin.com/in/omar-elhalawany" className="footer-social d-flex align-items-center justify-content-center bg-dark bg-opacity-50 rounded-3 text-decoration-none"><i className="fa-brands fa-linkedin fs-5 text-secondary py-1"></i></a>
                                <a target="blank" href="https://www.snapchat.com/t/4e1FQdfK" className="footer-social d-flex align-items-center justify-content-center bg-dark bg-opacity-50 rounded-3 text-decoration-none"><i className="fa-brands fa-snapchat fs-5 text-secondary py-1"></i></a>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-3">
                            <h3 className="d-flex align-items-center gap-2 fs-6 mb-4"><div className="footer-line"></div><span className="text-white fw-semibold">استكشف</span></h3>
                            <div className="d-flex flex-column gap-3">
                                <Link to="/" className="footer-sec small text-secondary text-decoration-none"><i className="fa-solid fa-chevron-left ms-1"></i> الرئيسية</Link>
                                <Link to="/blog" className="footer-sec small text-secondary text-decoration-none"><i className="fa-solid fa-chevron-left ms-1"></i> المدونة</Link>
                                <Link to="/about" className="footer-sec small text-secondary text-decoration-none"><i className="fa-solid fa-chevron-left ms-1"></i> من نحن</Link>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-3">
                            <h3 className="d-flex align-items-center gap-2 fs-6 mb-4"><div className="footer-line"></div><span className="text-white fw-semibold">التصنيفات</span></h3>
                            <div className="d-flex flex-column gap-3">
                                <Link to={`/blog?category=إضاءة`} className="footer-sec small text-secondary text-decoration-none"><i className="fa-solid fa-chevron-left ms-1"></i> إضاءة</Link>
                                <Link to={`/blog?category=بورتريه`} className="footer-sec small text-secondary text-decoration-none"><i className="fa-solid fa-chevron-left ms-1"></i> بورتريه</Link>
                                <Link to={`/blog?category=مناظر طبيعية`} className="footer-sec small text-secondary text-decoration-none"><i className="fa-solid fa-chevron-left ms-1"></i> مناظر طبيعية</Link>
                                <Link to={`/blog?category=تقنيات`} className="footer-sec small text-secondary text-decoration-none"><i className="fa-solid fa-chevron-left ms-1"></i> تقنيات</Link>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-3">
                            <h3 className="d-flex align-items-center gap-2 fs-6 mb-4"><div className="footer-line"></div><span className="text-white fw-semibold">ابقى على الاطلاع</span></h3>
                            <div className="d-flex flex-column gap-3">
                                <p className="small text-secondary mb-0">اشترك للحصول على أحدث المقالات <br></br> والتحديثات.</p>
                                <form>
                                    <input type="email" className="w-100 bg-dark bg-opacity-50 border border-1 border-black rounded-3 px-2 py-3 small text-white" placeholder="أدخل بريدك الالكتروني" />
                                    <button className="sub-btn btn bg-orange w-100 rounded-pill px-3 py-2 text-white mt-3">اشترك</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="copyright-border border-top border-1 border-secondary border-opacity-50 py-4">
                    <div className="container">
                        <div className="footer-copyright d-flex flex-column flex-md-row text-center align-items-center justify-content-between">
                            <div className="text-secondary small">© 2026 عدسة. صنع بكل <i className="fa-solid fa-heart text-orange"></i>جميع الحقوق محفوظة.</div>
                            <div className="d-flex gap-4 justify-content-center">
                                <a className="text-decoration-none text-secondary small cursor-pointer">سياسة الخصوصية</a>
                                <a className="text-decoration-none text-secondary small cursor-pointer">شروط الخدمة</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
