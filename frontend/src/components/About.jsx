import {
    CheckCircle2,
    ArrowRight,
} from "lucide-react";

import aboutImage from "../assets/about-image.png";

const features = [
    "Smart Lead Management",
    "Real-time Dashboard Analytics",
    "OTP & JWT Secure Authentication",
    "Team Collaboration & Reporting",
];

const About = () => {
    return (
        <section
        id="about"
        className="bg-white py-28">

            <div className="mx-auto flex max-w-7xl flex-col items-center gap-20 px-6 lg:flex-row">

                {/* LEFT */}

                <div className="relative w-full lg:w-1/2">

                    <div className="absolute -left-8 top-12 h-40 w-40 rounded-full bg-indigo-100 blur-3xl"></div>

                    <img
                        src={aboutImage}
                        alt="LeadDesk Illustration"
                        className="relative z-10 w-full rounded-[28px] border border-gray-100 bg-white p-2 shadow-[0_35px_70px_rgba(0,0,0,0.18)] transition-all duration-500 hover:scale-[1.02]"
                    />

                </div>

                {/* RIGHT */}

                <div className="w-full lg:w-1/2">

                    <span className="rounded-full bg-indigo-50 px-5 py-2 text-sm font-semibold tracking-wide text-indigo-600">

                        ABOUT LEADDESK

                    </span>

                    <h2 className="mt-6 text-5xl font-bold leading-tight text-gray-900">

                        Everything You Need
                        <br />
                        To Manage Leads
                        <br />
                        Like A Pro.

                    </h2>

                    <p className="mt-7 text-lg leading-8 text-gray-600">

                        LeadDesk helps businesses capture, organize and manage
                        every customer inquiry from one powerful dashboard.
                        Track progress, collaborate with your team and convert
                        more leads into happy customers.

                    </p>

                    <div className="mt-10 space-y-5">

                        {features.map((item) => (

                            <div
                                key={item}
                                className="flex items-center gap-4"
                            >

                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">

                                    <CheckCircle2 size={22} />

                                </div>

                                <h3 className="text-lg font-medium text-gray-800">

                                    {item}

                                </h3>

                            </div>

                        ))}

                    </div>

                    <button className="mt-12 flex items-center gap-2 rounded-2xl bg-indigo-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-indigo-700 hover:shadow-xl">

                        Learn More

                        <ArrowRight size={20} />

                    </button>

                </div>

            </div>

        </section>
    );
};

export default About;