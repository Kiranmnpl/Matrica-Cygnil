import React, { useState, useRef, useEffect } from "react";
import "../Landingpage.css";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

const API_BASE = (import.meta && import.meta.env && import.meta.env.VITE_API_BASE) || "http://localhost:8000";

export default function ContactForm() {
    const [form, setForm] = useState({
        first_name: "",
        second_name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // custom select state
    const [selectOpen, setSelectOpen] = useState(false);
    const [openParent, setOpenParent] = useState(null);
    const selectRef = useRef(null);

    function onChange(e) {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    }

    function handleSelect(item) {
        setForm((f) => ({ ...f, service: item }));
        setSelectOpen(false);
        setOpenParent(null);
    }

    useEffect(() => {
        function docClick(e) {
            if (selectRef.current && !selectRef.current.contains(e.target)) {
                setSelectOpen(false);
                setOpenParent(null);
            }
        }
        function onEsc(e) {
            if (e.key === "Escape") {
                setSelectOpen(false);
                setOpenParent(null);
            }
        }
        document.addEventListener("click", docClick);
        document.addEventListener("keydown", onEsc);
        return () => {
            document.removeEventListener("click", docClick);
            document.removeEventListener("keydown", onEsc);
        };
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/submit`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            console.log("submit response:", data);

            // Fetch stored contacts to confirm
            try {
                const contactsRes = await fetch(`${API_BASE}/contacts`);
                if (contactsRes.ok) {
                    const contactsJson = await contactsRes.json();
                    console.log("stored contacts:", contactsJson);
                } else {
                    console.warn("/contacts fetch returned", contactsRes.status);
                }
            } catch (cErr) {
                console.warn("Failed to fetch contacts:", cErr);
            }

            // optional: reset form on success
            if (res.ok) setForm({ first_name: "", second_name: "", email: "", phone: "", service: "", message: "" });
        } catch (err) {
            console.error("submit error", err);
            setError(String(err));
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="landingpage-contact-form" onSubmit={handleSubmit}>
            <input name="first_name" value={form.first_name} onChange={onChange} type="text" placeholder="First Name" />
            <input name="second_name" value={form.second_name} onChange={onChange} type="text" placeholder="Second Name" />
            <input name="email" value={form.email} onChange={onChange} type="email" placeholder="Email" />
            <input name="phone" value={form.phone} onChange={onChange} type="tel" placeholder="Ph. Number" />

            <div className="custom-select-inline" ref={selectRef}>
                <button
                    type="button"
                    className={`select-btn ${selectOpen ? "open" : ""}`}
                    onClick={() => setSelectOpen((s) => !s)}
                    aria-haspopup="true"
                    aria-expanded={selectOpen}
                >
                    {form.service || "Select Service "} <FaChevronDown className="chev" />
                </button>

                <ul className={`dropdown ${selectOpen ? "open" : ""}`}>
                    <li
                        className="dropdown-parent"
                        onClick={() => setOpenParent((p) => (p === "Services" ? null : "Services"))}
                        aria-expanded={openParent === "Services"}
                        role="button"
                        tabIndex={0}
                    >
                        <span>Services</span>
                        <FaChevronRight color="#757575" />
                        <ul className={`submenu ${openParent === "Services" ? "open" : ""}`}>
                            {
                                [
                                    "Penetration Testing",
                                    "Vulnerability Assessment",
                                    "Red Teaming",
                                    "Application Security Testing(AST)",
                                    "Secure Code Review",
                                    "Social Engineering Simulation",
                                    "Threat Hunting",
                                    "Security Awareness Training",
                                ].map((service) => (
                                    <li key={service} onClick={() => handleSelect(service)}>
                                        {service}
                                    </li>
                                ))
                            }
                        </ul>
                    </li>

                    <li
                        className="dropdown-parent"
                        onClick={() => setOpenParent((p) => (p === "Products" ? null : "Products"))}
                        aria-expanded={openParent === "Products"}
                        role="button"
                        tabIndex={0}
                    >
                        <span>Products</span>
                        <FaChevronRight color="#757575" />
                        <ul className={`submenu ${openParent === "Products" ? "open" : ""}`}>
                            {[
                                "Psychy OS",
                                "Psychy Browser",
                                "Psychy Shell IDE",
                                "Cygnil",
                            ].map((product) => (
                                <li key={product} onClick={() => handleSelect(product)}>
                                    {product}
                                </li>
                            ))}
                        </ul>
                    </li>
                </ul>
            </div>

            <textarea name="message" value={form.message} onChange={onChange} placeholder="Write a message" />

            <button type="button" className="submit-btn" disabled={loading} onClick={handleSubmit}>
                {loading ? "Sending…" : "Get in touch"}
            </button>

            {error && <div className="form-error">{error}</div>}
        </form>
    );
}

