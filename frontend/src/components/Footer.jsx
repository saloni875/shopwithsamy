import { useState } from "react";
import { Link } from "react-router-dom";

const CONTACT_EMAIL = "saumaya07890@gmail.com";
const WHATSAPP_NUMBER = "918789088068";
const ADDRESS = "Sri Krishna Nagar, Patna, Bihar – 800001, India";

function Footer() {
    const [openSection, setOpenSection] = useState(null);
    const [openFaq, setOpenFaq] = useState(null);

    const faqs = [
        {
            id: 1,
            question: "How do I place an order?",
            answer:
                "Choose the products you love, add them to your cart, and follow the checkout instructions to place your order.",
        },
        {
            id: 2,
            question: "How long does shipping take?",
            answer:
                "Orders are usually processed within 7-8 business days. Delivery time may vary depending on your location.",
        },
        {
            id: 3,
            question: "Do you offer returns or exchanges?",
            answer:
                "Yes, eligible products can be returned or exchanged according to our return and exchange policy.",
        },
        {
            id: 4,
            question: "How can I track my order?",
            answer:
                "Once your order has been shipped, you will receive tracking details through the contact information provided during checkout.",
        },
        {
            id: 5,
            question: "How can I contact you?",
            answer:
                "You can contact us through WhatsApp or email. We will be happy to help.",
        },
    ];

    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };

    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hello ShopWithSamy! I need some assistance."
    )}`;

    const informationLinks = (
        <div className="space-y-3">
            <Link to="/privacy-policy" className="block hover:text-pink-600">
                Privacy Policy
            </Link>

            <Link to="/terms-and-conditions" className="block hover:text-pink-600">
                Terms & Conditions
            </Link>

            <Link to="/return-shipping-policy" className="block hover:text-pink-600">
                Return & Shipping Policy
            </Link>
        </div>
    );

    const shopLinks = (
        <div className="space-y-3">
            <Link to="/" className="block hover:text-pink-600">
                Shop
            </Link>

            <Link to="/category" className="block hover:text-pink-600">
                All Products
            </Link>

            <Link to="/contact" className="block hover:text-pink-600">
                Contact Us
            </Link>
        </div>
    );

    const socialLinks = (
        <div className="space-y-3">
            <a
                href="https://www.instagram.com/shopwithsamy/"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-pink-600"
            >
                Instagram
            </a>

            <a
                href="https://www.youtube.com/@shopwithsamy"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-pink-600"
            >
                YouTube
            </a>

            <a
                href="https://www.facebook.com/shopwithsamy07/"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-pink-600"
            >
                Facebook
            </a>
        </div>
    );

    const contactDetails = (
        <div className="space-y-3">
            <div>
                <p className="font-semibold">Email</p>
                <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-pink-600 break-all"
                >
                    {CONTACT_EMAIL}
                </a>
            </div>

            <div>
                <p className="font-semibold">Customer Support</p>
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pink-600"
                >
                    Chat with us on WhatsApp
                </a>
            </div>

            <div>
                <p className="font-semibold">Address</p>
                <p className="leading-relaxed">
                    Sri Krishna Nagar,<br />
                    Patna, Bihar – 800001,<br />
                    India
                </p>
            </div>
        </div>
    );

    return (
        <footer className="bg-pink-100 py-3 mt-auto">

            {/* Mobile Footer */}
            <div className="block lg:hidden">

                {/* FAQ */}
                <div className="bg-pink-100 text-black mb-2 border-b border-pink-300">
                    <h4
                        className="flex items-center justify-between cursor-pointer p-3 font-bold w-full text-center font-['Playfair_Display']"
                        onClick={() => toggleSection("faq")}
                    >
                        FAQ
                        <span className="ml-auto mr-4">
                            {openSection === "faq" ? "⌃" : "⌄"}
                        </span>
                    </h4>

                    <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            openSection === "faq" ? "max-h-[1200px]" : "max-h-0"
                        }`}
                    >
                        <div className="bg-pink-200 p-3 flex flex-col items-center">
                            {faqs.map((faq) => (
                                <div
                                    key={faq.id}
                                    className="border-b border-pink-300 py-3 w-full max-w-xl text-center"
                                >
                                    <h4
                                        className="cursor-pointer font-semibold text-lg font-['Playfair_Display']"
                                        onClick={() =>
                                            setOpenFaq(
                                                openFaq === faq.id ? null : faq.id
                                            )
                                        }
                                    >
                                        {faq.question}
                                    </h4>

                                    <div
                                        className={`overflow-hidden transition-all duration-300 ${
                                            openFaq === faq.id
                                                ? "max-h-80 mt-2"
                                                : "max-h-0"
                                        }`}
                                    >
                                        <p
                                            className="text-xl text-pink-700"
                                            style={{
                                                fontFamily: "Dancing Script, cursive",
                                            }}
                                        >
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Information */}
                <div className="text-center border-b border-pink-300 py-3">
                    <h4
                        className="flex items-center p-2 justify-between cursor-pointer font-bold font-['Playfair_Display']"
                        onClick={() => toggleSection("information")}
                    >
                        INFORMATION
                        <span className="ml-auto mr-4">
                            {openSection === "information" ? "⌃" : "⌄"}
                        </span>
                    </h4>

                    {openSection === "information" && (
                        <div className="mt-2">
                            {informationLinks}
                        </div>
                    )}
                </div>

                {/* Contact / Shop */}
                <div className="text-center border-b border-pink-300 py-3">
                    <h4
                        className="flex items-center p-2 justify-between cursor-pointer font-bold font-['Playfair_Display']"
                        onClick={() => toggleSection("contact")}
                    >
                        CONTACT US
                        <span className="ml-auto mr-4">
                            {openSection === "contact" ? "⌃" : "⌄"}
                        </span>
                    </h4>

                    {openSection === "contact" && (
                        <div className="mt-2">
                            {shopLinks}
                            <div className="border-t border-pink-300 mt-4 pt-4 px-4 text-sm">
                                {contactDetails}
                            </div>
                        </div>
                    )}
                </div>

                {/* Follow Us */}
                <div className="text-center border-b border-pink-300 py-3">
                    <h4
                        className="flex items-center p-2 justify-between cursor-pointer font-bold font-['Playfair_Display']"
                        onClick={() => toggleSection("follow-us")}
                    >
                        FOLLOW US
                        <span className="ml-auto mr-4">
                            {openSection === "follow-us" ? "⌃" : "⌄"}
                        </span>
                    </h4>

                    {openSection === "follow-us" && (
                        <div className="mt-2">
                            {socialLinks}
                        </div>
                    )}
                </div>
            </div>

            {/* Desktop Footer */}
            <div className="hidden lg:grid lg:grid-cols-5 gap-8 max-w-7xl mx-auto px-8 py-8 text-gray-800">

                {/* FAQ */}
                <div>
                    <h3 className="text-xl font-bold font-['Playfair_Display'] mb-4">
                        FAQ
                    </h3>

                    <div className="space-y-3">
                        {faqs.map((faq) => (
                            <div key={faq.id}>
                                <p
                                    onClick={() =>
                                        setOpenFaq(
                                            openFaq === faq.id ? null : faq.id
                                        )
                                    }
                                    className="text-sm cursor-pointer hover:text-pink-600"
                                >
                                    {faq.question}
                                </p>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ${
                                        openFaq === faq.id
                                            ? "max-h-80 mt-2"
                                            : "max-h-0"
                                    }`}
                                >
                                    <p className="text-sm text-pink-700">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Information */}
                <div>
                    <h3 className="text-xl font-bold font-['Playfair_Display'] mb-4">
                        INFORMATION
                    </h3>

                    {informationLinks}
                </div>

                {/* Shop */}
                <div>
                    <h3 className="text-xl font-bold font-['Playfair_Display'] mb-4">
                        SHOP
                    </h3>

                    {shopLinks}
                </div>

                {/* Contact Details */}
                <div>
                    <h3 className="text-xl font-bold font-['Playfair_Display'] mb-4">
                        CONTACT US
                    </h3>

                    {contactDetails}
                </div>

                {/* Follow Us */}
                <div>
                    <h3 className="text-xl font-bold font-['Playfair_Display'] mb-4">
                        FOLLOW US
                    </h3>

                    {socialLinks}
                </div>

            </div>

            {/* Copyright */}
            <div className="mx-auto text-center mt-4 px-3">
                <p className="text-gray-700 text-sm">
                    &copy; {new Date().getFullYear()} ShopWithSamy. All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;