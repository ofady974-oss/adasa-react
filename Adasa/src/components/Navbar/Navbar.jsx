import React, { useState } from 'react'
import navLogo from "../../assets/navbarLogo.png"
import "./Navbar.css"
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false)




    return (
        <>
            <nav className="py-2 fixed-top border-bottom border-secondary border-1 border-opacity-25 w-100">
                <div className="container">
                    <div className="d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-center">
                            <Link to="/" className="navLogo navbar d-flex gap-2 align-items-center text-decoration-none">
                                <img src={navLogo} alt="Adasa Logo" className="Logo" />
                                <div className="d-flex flex-column">
                                    <span className="fw-bold fs-5 text-white">عدسة</span>
                                    <span className="small text-orange d-none d-md-inline-block">عالم التصوير الفوتوغرافي</span>
                                </div>
                            </Link>
                            <button onClick={() => setIsOpen(!isOpen)} className="navToggler btn btn-secondary size-45 d-flex align-items-center justify-content-center d-md-none"><i className="fa-solid fa-bars fs-4"></i></button>
                            <div className="navButtons d-none d-md-flex flex-column flex-md-row gap-4 border border-1 border-secondary border-opacity-25 p-2 rounded-pill">
                                <NavLink className="text-decoration-none text-neutral py-2 px-3 rounded-pill small" to="/">الرئيسية</NavLink>
                                <NavLink className="text-decoration-none text-neutral py-2 px-3 rounded-pill small" to="/blog">المدونة</NavLink>
                                <NavLink className="text-decoration-none text-neutral py-2 px-3 rounded-pill small" to="/about">من نحن</NavLink>
                            </div>
                            <div className="navSearch d-none d-md-flex gap-2">
                                <span className="searchBtn btn text-secondary align-items-center d-none d-md-flex"><i className="fa-solid fa-search"></i></span>
                                <Link className="readBtn btn py-2 px-3 bg-orange rounded-pill text-white w-100" to="blog">ابدأ القراءة</Link>
                            </div>
                        </div>
                        <div className={`navButtons ${isOpen ? '' : 'd-none'} navMobile d-md-none d-flex flex-column gap-2 border border-1 border-secondary border-opacity-25 p-3 rounded-5`}>
                            <NavLink onClick={() => setIsOpen(!isOpen)} className="text-decoration-none text-neutral py-2 px-3 rounded-4 small" to="/">الرئيسية</NavLink>
                            <NavLink onClick={() => setIsOpen(!isOpen)} className="text-decoration-none text-neutral py-2 px-3 rounded-4 small" to="/blog">المدونة</NavLink>
                            <NavLink onClick={() => setIsOpen(!isOpen)} className="text-decoration-none text-neutral py-2 px-3 rounded-4 small" to="/about">من نحن</NavLink>
                            <div className="navSearch d-flex d-md-none gap-2 mt-2">
                                <span className="searchBtn btn text-secondary align-items-center d-none d-md-flex"><i className="fa-solid fa-search"></i></span>
                                <Link onClick={() => setIsOpen(!isOpen)} className="readBtn btn py-2 px-3 bg-orange rounded-pill text-white w-100" to="blog">ابدأ القراءة</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}
