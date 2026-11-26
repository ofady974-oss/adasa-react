import React from 'react'
import "./Subscription.css"

export default function Subscription() {
    return (
        <>
            <section id="subscription" className="py-5 border-top border-secondary border-1 border-opacity-10">
                <div className="container my-5 d-flex align-items-center justify-content-center">
                    <div className="bg-dark bg-opacity-50 p-5 d-flex flex-column rounded-5 align-items-center text-center overflow-hidden">
                        <div className="subscription-icon rounded-4 d-flex align-items-center justify-content-center mb-3">
                            <i className="fa-solid fa-envelope fs-3 text-white"></i>
                        </div>
                        <h2 className="fs-1 fw-bold mb-3 text-white wsnowrap">اشترك في <span className="text-orange">نشرتنا الإخبارية</span></h2>
                        <p className="text-secondary fs-5 mb-4">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
                        <form className="w-100 d-flex flex-column flex-md-row gap-3 justify-content-center mb-4">
                            <input type="email" placeholder="أدخل بريدك الإلكتروني" className="subscriptionInput bg-dark bg-black p-3 text-white rounded-3 border border-1 border-dark border-opacity-50" />
                            <button className="btn bg-orange text-white fw-bold px-4 py-3">أشترك الآن</button>
                        </form>
                        <div className="row g-2 justify-content-between align-items-center">
                            <div className="subscription-sub-modal col-6 col-md-4 col-lg-3">
                                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="subscription photos" className="subscription-images rounded-circle" />
                                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" alt="subscription photos" className="subscription-images rounded-circle" />
                                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" alt="subscription photos" className="subscription-images rounded-circle" />
                            </div>
                            <span className="subscription-sub-modal col-6 col-md-4 col-lg-3 text-secondary fw-medium small">انضم ل <span className="text-white">+10,000</span> مصور</span>
                            <span className="subscription-sub-modal col-6 col-md-4 col-lg-3 text-secondary small">بدون إزعاج</span>
                            <span className="subscription-sub-modal col-6 col-md-4 col-lg-3 text-secondary small">إلغاء الاشتراك في آي وقت</span>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
