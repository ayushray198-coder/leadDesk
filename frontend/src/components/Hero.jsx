import { ArrowRight, Play } from "lucide-react";
import heroBg from "../assets/hero-bg.png";
import heroImage from "../assets/hero-image.png";
import { Link } from "react-router-dom";


const Hero = () => {
    return (
        <section
           to="home"
            className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            <div className="mx-auto flex min-h-[800px] max-w-7xl flex-col items-center justify-between gap-14 px-6 pt-12 lg:flex-row">

                {/* ================= LEFT ================= */}

                <div className="w-full lg:w-[46%]">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-5 py-2 text-sm font-medium text-gray-700 backdrop-blur-md">

                        ⚡ Smart Lead Management Platform

                    </div>

                    <h1 className="text-[52px] font-extrabold leading-[1.05] tracking-tight text-[#101828] lg:text-[72px]">

                        Capture Leads.

                        <br />

                        <span className="text-indigo-600">

                            Manage Better.

                        </span>

                        <br />

                        Grow Your Business.

                    </h1>

                    <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">

                        LeadDesk helps businesses capture, organize and manage leads
                        from one modern dashboard built for startups, agencies and
                        growing companies.

                    </p>

                    <div className="mt-10 flex flex-wrap gap-5">

                        <Link 
                        to="/signup" className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-indigo-700 hover:shadow-xl">

                            Get Started

                            <ArrowRight size={20} />

                        </Link>

                        <button className="flex items-center gap-2 rounded-2xl border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-700 transition-all duration-300 hover:bg-gray-100">

                            <Play size={18} />

                            Learn More

                        </button>

                    </div>

                    <div className="mt-14 mb-12 flex flex-wrap gap-10">

                        <div>

                            <h3 className="text-3xl font-bold text-gray-900">
                                500+
                            </h3>

                            <p className="mt-1 text-gray-500">
                                Businesses
                            </p>

                        </div>

                        <div>

                            <h3 className="text-3xl font-bold text-gray-900">
                                10K+
                            </h3>

                            <p className="mt-1 text-gray-500">
                                Leads Managed
                            </p>

                        </div>

                        <div>

                            <h3 className="text-3xl font-bold text-gray-900">
                                99%
                            </h3>

                            <p className="mt-1 text-gray-500">
                                Client Satisfaction
                            </p>

                        </div>

                    </div>

                </div>

                {/* ================= RIGHT ================= */}

                <div className="flex w-full justify-center pb-12 lg:w-[54%]">

                    <div className="relative w-full max-w-[720px]">

                        {/* Background Blur */}

                        <div className="absolute -left-8 top-10 h-52 w-52 rounded-full bg-indigo-200/40 blur-3xl"></div>

                        <div className="absolute -right-8 bottom-10 h-52 w-52 rounded-full bg-sky-200/40 blur-3xl"></div>

                        {/* Dashboard Card */}

                        <div className="relative  rounded-[28px] border border-white/60 bg-white/60 p-4 shadow-[0_35px_80px_rgba(0,0,0,0.15)] backdrop-blur-xl">

                            <img
                                src={heroImage}
                                alt="LeadDesk Dashboard"
                                className="w-full rounded-2xl object-cover transition-all duration-500 hover:-translate-y-1 hover:scale-[1.01] drop-shadow-[0_25px_50px_rgba(0,0,0,0.18)]"
                            />

                        </div>

                        {/* Floating Card */}

                        <div className="absolute -bottom-8 left-8 hidden rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-xl lg:block">

                            <p className="text-sm text-gray-500">
                                Active Leads
                            </p>

                            <h3 className="mt-1 text-3xl font-bold text-indigo-600">
                                1,248
                            </h3>

                            <p className="mt-1 text-sm font-medium text-green-600">
                                +18% this month
                            </p>

                        </div>

                        {/* Floating Badge */}

                        <div className="absolute -right-6 top-8 hidden rounded-2xl bg-indigo-600 px-5 py-4 text-white shadow-2xl lg:block">

                            <p className="text-xs uppercase tracking-wider opacity-80">
                                Success Rate
                            </p>

                            <h3 className="mt-1 text-2xl font-bold">
                                98%
                            </h3>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Hero;