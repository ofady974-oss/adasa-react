import React from 'react'
import "./OurTeam.css"

export default function OurTeamCard({ data }) {

    const { author } = data

    return (
        <>
            <div className="OurTeamCard col-12 col-md-4">
                <div className="inner border border-1 border-dark  p-4 rounded-4 d-flex flex-column align-items-center justify-content-center">
                    <div className="position-relative">
                        <img src={author.avatar} alt="failed to load ..." className="rounded-circle size-100 border border-4 border-dark mb-4" />
                        <div className="author-img-icon position-absolute bg-orange rounded-circle d-flex align-items-center justify-content-center size-2"><i className="fa-solid fa-check text-white small"></i></div>
                    </div>
                    <h3 className="fw-bold fs-5 text-white mb-0">{author.name}</h3>
                    <span className="text-orange small fw-medium mb-3">{author.role}</span>
                    <div className="d-flex gap-3">
                        <a href="#" className="btn text-white bg-dark size-45 d-flex align-items-center justify-content-center p-3"><i className="fa-brands fa-x-twitter text-secondary fs-5"></i></a>
                        <a href="#" className="btn text-white bg-dark size-45 d-flex align-items-center justify-content-center p-3"><i className="fa-brands fa-github text-secondary fs-5"></i></a>
                        <a href="#" className="btn text-white bg-dark size-45 d-flex align-items-center justify-content-center p-3"><i className="fa-brands fa-linkedin text-secondary fs-5"></i></a>
                    </div>
                </div>
            </div>
        </>
    )
}
