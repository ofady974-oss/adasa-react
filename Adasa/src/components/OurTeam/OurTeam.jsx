import React from 'react'
import "./OurTeam.css"
import OurTeamCard from './OurTeamCard';
import data from "../../assets/posts.json"

export default function OurTeam() {

    const posts = data.posts

    return (
        <>
            <section id="OurTeam" className="py-5">
                <div className="container py-5">
                    <div className="d-flex flex-column align-items-center justify-content-center text-center">
                        <span className="greeting py-2 px-3 rounded-pill text-orange mb-3">فريقنا</span>
                        <h2 className="text-white fw-bold fs-1 mb-3">تعرف على كتابنا</h2>
                        <p className="text-secondary mb-5">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
                        <div className="row g-4 w-100 px-md-5">
                            {posts.map((el) => <OurTeamCard key={el.id} data={el} />)}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
