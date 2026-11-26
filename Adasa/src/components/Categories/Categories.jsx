import React from 'react'
import "./Categories.css"
import data from "../../assets/posts.json"
import CategoriesCard from './CategoriesCard'

export default function Categories() {
    const categories = data.categories



    return (
        <>
            <section id="Categories" className="border-top border-secondary border-1 border-opacity-25 py-5">
                <div className="container d-flex flex-column align-items-center justify-content-center my-5 text-center">
                    <div className="categories-title w-fit-content py-2 px-3 rounded-pill small fw-bold mb-3">التصنيفات</div>
                    <h2 className="text-white fw-bold articles-name">استكشف حسب الموضوع</h2>
                    <p className="mt-3 text-secondary fw-medium">اعثر على محتوى مصمم حسب اهتماماتك</p>
                    <div className="row g-3 w-100 mt-4">
                        {categories.map((el) => (
                            <CategoriesCard key={el.name} data={el} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
