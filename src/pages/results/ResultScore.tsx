import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type SkillType = "Overall" | "Speaking" | "Listening" | "Reading" | "Writing";

interface SkillContent {
  explanation: string;
  advice: string;
}

export default function ResultScore() {
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillType>("Overall");

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const skillContent: Record<SkillType, SkillContent> = {
    Overall: {
      explanation: "Competent User (Band 6.5)",
      advice:
        "You have an effective command of English despite occasional inaccuracies and misunderstandings. You can use and understand fairly complex language, particularly in familiar situations. To move higher, aim for more consistency and accuracy in all skills, and focus on reducing small grammar and vocabulary errors that cause minor misunderstandings.",
    },
    Speaking: {
      explanation:
        "Band 6.5 speakers can communicate quite fluently and at length, though with some hesitation or repetition. Vocabulary range is adequate for most topics, though limited flexibility can cause occasional inaccuracy. Grammar control is generally good, though noticeable errors occur. Pronunciation is clear enough to be easily understood, with some lapses on complex ideas.",
      advice:
        "Engage in spontaneous discussions on less familiar topics. Focus on expanding your vocabulary and grammar variety so you can express subtle ideas more precisely. Record yourself speaking and identify where hesitations or self-corrections occur. Practice natural rhythm and connected speech by shadowing native speakers in podcasts or videos.",
    },
    Listening: {
      explanation:
        "At Band 7, listeners can understand the main ideas and detailed information in complex speech on familiar topics. Occasional difficulty may occur with idiomatic or highly specialized language, but comprehension is generally strong.",
      advice:
        "Continue listening to podcasts, news, and discussions without subtitles. Practice predicting upcoming information based on context. Occasionally take notes, summarizing what you heard in your own words. Expose yourself to varied accents and complex discussions to refine focus on key points and implied meaning.",
    },
    Reading: {
      explanation:
        "At Band 7, readers can understand complex texts and recognize opinions, attitudes, and implied meaning. They are comfortable with detail and argument structure but may miss some subtle points or complex vocabulary.",
      advice:
        "Read a wide range of materials such as editorials, reports, and research summaries. Work on identifying the author’s purpose and viewpoint. Time yourself to improve reading speed and accuracy. Practice paraphrasing and summarizing complex information in your own words.",
    },
    Writing: {
      explanation:
        "Band 5.5 writers can produce a response that is generally understandable but may have unclear organization, limited vocabulary, and frequent grammar errors. Complex sentences are attempted but often inaccurate. Task response may be partial or ideas underdeveloped.",
      advice:
        "Focus on planning your essays before writing. Make sure each paragraph has one clear idea, supported with examples. Work on grammatical accuracy—especially sentence structure and verb forms. Expand your vocabulary and review model essays to understand how ideas are logically connected. Practice writing under timed conditions and seek feedback.",
    },
  };

  const scores = [
    { skill: "Speaking" as SkillType, score: "6.5" },
    { skill: "Listening" as SkillType, score: "7.0" },
    { skill: "Reading" as SkillType, score: "7.0" },
    { skill: "Writing" as SkillType, score: "5.5" },
    { skill: "Overall" as SkillType, score: "6.5" },
  ];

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

  const moreOptions = [
    {
      title: "Understand your band score",
      icon: "💡",
    },
    {
      title: "Check who accepts IELTS",
      icon: "🌐",
    },
    {
      title: "Book IELTS",
      icon: "📅",
    },
    {
      title: "Terms and conditions",
      icon: "📄",
    },
    {
      title: "One skill retake",
      icon: "🔄",
    },
  ];

  useEffect(() => {
    document.title = "Results final score";
  }, []); // Re-run effect when pageTitle changes


  return (
    <>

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
        <main className="max-w-5xl mx-auto px-6 py-8">
          {/* Back Link */}
          <button
            onClick={() => navigate("/results/table")}
            className="text-[#0066cc] text-sm font-medium mb-8 inline-flex items-center hover:underline"
          >
            ‹ Back to results
          </button>

          {/* White Container */}
          <div className="bg-white rounded-lg p-8 md:p-12 mb-8 border border-[#e3e3e3]">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-primary-text mb-8">
              IELTS Academic
            </h1>

            {/* Candidate Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="text-[#E31837] text-sm font-semibold mb-1">
                  Candidate number
                </h2>
                <p className="text-primary-text text-base">031125</p>
              </div>
              <div>
                <h2 className="text-[#E31837] text-sm font-semibold mb-1">
                  Candidate name
                </h2>
                <p className="text-primary-text text-base">JALOLIDDIN</p>
              </div>
              <div>
                <h2 className="text-[#E31837] text-sm font-semibold mb-1">
                  TRF number
                </h2>
                <p className="text-primary-text text-base">
                  23UZ031125ISAA004A
                </p>
              </div>
              <div>
                <h2 className="text-[#E31837] text-sm font-semibold mb-1">
                  Centre number
                </h2>
                <p className="text-primary-text text-base">UZ004</p>
              </div>
              <div>
                <h2 className="text-[#E31837] text-sm font-semibold mb-1">
                  Test date
                </h2>
                <p className="text-primary-text text-base">15/08/2025</p>
              </div>
            </div>

            {/* About This Result Box */}
            <div className="bg-[#3d3d3d] text-white p-6 rounded-lg flex items-start gap-4">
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
              <div>
                <h3 className="text-base font-semibold mb-2">
                  About this result
                </h3>
                <p className="text-sm leading-6">
                  Your results available online are not official. They are
                  provisional only until you receive your official Test Report
                  Form (TRF).
                </p>
              </div>
            </div>
          </div>

          {/* Score Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {scores.map((item) => (
              <button
                key={item.skill}
                onClick={() => setSelectedSkill(item.skill)}
                className={`shadow-md py-4 rounded-xl hover:bg-[#E31837] hover:[&>*]:text-white cursor-pointer ${
                  selectedSkill === item.skill ? "bg-[#E31837]" : "bg-white"
                }`}
              >
                <h3
                  className={`text-sm font-medium mb-3 ${
                    selectedSkill === item.skill
                      ? "text-white"
                      : "text-primary-text"
                  }`}
                >
                  {item.skill}
                </h3>
                <p
                  className={`text-4xl font-bold  ${
                    selectedSkill === item.skill
                      ? "text-white"
                      : "text-[#E31837]"
                  }`}
                >
                  {item.score}
                </p>
              </button>
            ))}
          </div>

          <div className="bg-white p-10 rounded">
            {/* Score Explained */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-primary-text mb-3 border-l-4 border-orange-500 pl-4">
                Your score explained
              </h3>
              <p className="text-lg text-primary-text pl-6 whitespace-pre-line">
                {skillContent[selectedSkill].explanation}
              </p>
            </div>
            {/* Advice to Improve */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-primary-text mb-3 border-l-4 border-orange-500 pl-4">
                Advice to improve your score
              </h3>
              <p className="text-lg text-primary-text leading-7 pl-6 whitespace-pre-line">
                {skillContent[selectedSkill].advice}
              </p>
            </div>
            {/* Share Your Score */}
            <div className="flex items-center justify-end gap-4">
              <span className="text-sm font-semibold text-[#E31837] uppercase">
                Share your score
              </span>
              <button className="w-12 h-12 bg-[#0A66C2] rounded flex items-center justify-center hover:opacity-90">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </button>
              <button className="w-12 h-12 bg-[#1877F2] rounded flex items-center justify-center hover:opacity-90">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>
            </div>
          </div>

          {/* More Options Section */}
          <div className="my-8">
            <h2 className="text-2xl font-bold text-primary-text mb-6">
              More options for this test
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {moreOptions.map((option, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-[#e3e3e2] p-6 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="text-4xl mb-4">{option.icon}</div>
                  <h3 className="text-base font-semibold text-primary-text">
                    {option.title}
                  </h3>
                </div>
              ))}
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
