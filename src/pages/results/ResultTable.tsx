import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Helmet } from "react-helmet";

export default function ResultTable() {
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleViewResult = () => {
    navigate("/results/score");
  };

  const faqs = [
    {
      question:
        "When will I get my IELTS on computer results (including IELTS for UKVI)?",
      answer:
        "Your IELTS on computer results will be available online typically within 1 to 5 days after your test date.",
    },
    {
      question:
        "When will I get my IELTS on paper results (including IELTS for UKVI)?",
      answer:
        "Your IELTS on paper results will be available online at 12:00 am GMT on the 13th day after the test.",
    },
    {
      question: "When will I get my IELTS for UKVI Life Skills results?",
      answer:
        "Your IELTS for UKVI Life Skill Results are available online from 12:00 am GMT on the 7th day after the test.",
    },
    {
      question: "When will I get my official results by mail?",
      answer:
        "Your IELTS test centre will send your official Test Report Form (TRF) to your postal address.\n\n• IELTS on computer: Your TRF will be posted typically within 1 to 5 days after your test date.\n• IELTS on paper: Your TRF will be posted 13 days after your test date.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Check your IELTS results | IDP IELTS</title>
      </Helmet>
      <div className="min-h-screen bg-[#f4f5f4]">
        {/* Header */}
        <header className="bg-white border-b border-[#e3e3e2]">
          <div className="max-w-7xl mx-auto px-6 py-6 flex justify-center">
            <img
              src="https://image.ielts.idp.com/IELTS_Website_Rebrand/assets/home/idp_ielts_logo.svg"
              alt="IDP IELTS Logo"
              className="h-8"
            />
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-6 py-8 space-y-4">
          {/* Go Back Link */}
          <a
            href="/results/check-your-result"
            className="text-[#0066cc] text-sm font-medium mb-8 inline-block hover:underline"
          >
            ‹ Go back
          </a>

          {/* Greeting */}
          <h1 className="text-3xl font-bold text-primary-text mb-3">
            Hi Jaloliddin,
          </h1>

          <p className="text-base text-primary-text mb-6 leading-7">
            Here are your IDP IELTS results for any tests you've taken over the
            past two years.
          </p>

          {/* Info Box */}
          <div className="bg-[#3d3d3d] text-white p-6 rounded-lg mb-6 flex items-start gap-4">
            <svg
              className="w-6 h-6 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm leading-6">
              Your results available online are not official. They are
              provisional only until you receive your official Test Report Form
              (TRF).
            </p>
          </div>

          {/* Results Card */}
          <div
            className="bg-white rounded-lg p-6 mb-8 cursor-pointer hover:shadow-md transition-shadow border border-[#e3e3e2] flex items-center justify-between"
            onClick={handleViewResult}
          >
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-[#E31837] mb-1">
                IELTS Academic
              </h3>
              <p className="text-sm text-gray-600">15/08/2025</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-[#22c55e]">
                Available
              </span>
              <svg
                className="w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </main>
        {/* FAQ Section */}
        <div className="bg-white">
          <div className="max-w-5xl mx-auto px-6 py-8 space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border-b border-[#e3e3e2] overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className={`w-full px-6 py-4 text-left flex items-center justify-between cursor-pointer ${
                    expandedFaq === index ? "[&>span]:text-ielts-red" : ""
                  }`}
                >
                  <span className="text-base font-medium text-primary-text pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-4 pt-2 text-sm text-gray-600 leading-6 whitespace-pre-line">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Footer */}
        <footer className="bg-[#323441] text-white rounded-t-3xl">
          <div className="max-w-5xl mx-auto px-6 py-12">
            {/* Main Footer Content */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 border-b border-gray-600 pb-8">
              {/* Logo and Country */}
              <div>
                <img
                  src="https://images.ctfassets.net/unrdeg6se4ke/1NUNAmvNnPvwqzeb2lOWmv/a0794728c50bdeb6251cc3466d67e2a5/IDP_IELTS_COBRAND.svg"
                  alt="IDP IELTS Logo"
                  className="h-8 mb-4"
                />
              </div>

              {/* Useful Links */}
              <div>
                <h3 className="text-base font-semibold mb-4">Useful links</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      Who accepts IELTS?
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      News and articles
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      IELTS Events & Seminars
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      IELTS Masterclass
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      Your IELTS results
                    </a>
                  </li>
                </ul>
              </div>

              {/* Featured */}
              <div>
                <h3 className="text-base font-semibold mb-4">Featured</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      IELTS Academic
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      IELTS General Training
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      IELTS by IDP app
                    </a>
                  </li>
                </ul>
              </div>

              {/* Need Help */}
              <div>
                <h3 className="text-base font-semibold mb-4">Need help?</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      Find a test centre
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#E31837] transition-colors"
                    >
                      Contact us
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Media */}
            <div className="mb-8 border-b border-gray-600 pb-8">
              <h3 className="text-base font-semibold mb-4">
                IDP IELTS – Uzbekistan
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/exams.uz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-[#3d3d3d]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com/examsuz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-[#3d3d3d]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://t.me/examsuz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-[#3d3d3d]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Partners Logos */}
            <div className="mb-6">
              <img
                src="https://image.ielts.idp.com/IELTS_Website_Rebrand/assets/home/multi-share-holders.svg"
                alt="IELTS Partners"
                className="h-12"
              />
            </div>

            {/* Copyright Text */}
            <div className="text-xs text-gray-400 mb-4">
              <p className="mb-2">
                IELTS is jointly owned by the British Council; IDP IELTS; and
                Cambridge University Press & Assessment
              </p>
              <p>
                © IELTS Partners. IELTS Partners defined as The British Council,
                IELTS Australia Pty. Ltd. and Cambridge English (part of
                Cambridge University Press & Assessment)
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap gap-4 text-xs text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                Legal notices
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Privacy policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookie policy
              </a>
              <span>Copyright 2025 IDP IELTS</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
