import { useState } from "react";
import { useForm } from "react-hook-form";
import {
    ArrowRight,
    CheckCircle2,
    LoaderCircle,
} from "lucide-react";

import { createLead } from "../services/leadService";


const links = [
    {
        title: "Free Consultation",
        text: "Discuss your project with our team.",
    },
    {
        title: "24 Hour Response",
        text: "Quick response to every inquiry.",
    },
    {
        title: "Secure Communication",
        text: "Your project details remain private.",
    },
    {
        title: "Modern Development",
        text: "Built using the latest technologies.",
    },
]

const Contact = () => {
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const response = await createLead(data);

            alert(response.message);

            reset();
        } catch (error) {
            alert(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="bg-gray-100 py-24">

            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-16 text-center">

                    <span className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-semibold text-indigo-600">

                        CONTACT US

                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-gray-900">

                        Let's Build Something
                        Amazing Together.

                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">

                        Have a project in mind? Fill out the form and
                        we'll get back to you within 24 hours.

                    </p>

                </div>

                <div className="grid gap-12 lg:grid-cols-2">

                    {/* LEFT */}

                    <div className="flex flex-col justify-center">

                        <span className="mb-4 w-fit rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
                            LET'S CONNECT
                        </span>

                        <h3 className="text-5xl font-bold leading-tight text-gray-900">
                            Have a Project
                            <br />
                            In Mind?
                        </h3>

                        <p className="mt-6 max-w-md text-lg leading-8 text-gray-600">
                            Share your project requirements with us. We'll understand your
                            goals, discuss the best solution and help bring your ideas to life.
                        </p>

                        <div className="mt-10 space-y-5">

                            {links.map((item) => (

                                <div
                                    key={item.title}
                                    className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:shadow-md"
                                >

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">

                                        <CheckCircle2 size={22} />

                                    </div>

                                    <div>

                                        <h4 className="font-semibold text-gray-900">
                                            {item.title}
                                        </h4>

                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            {item.text}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>



                    {/* RIGHT */}

                    <div className="rounded-[32px] border border-gray-200 bg-white p-10 shadow-[0_25px_60px_rgba(0,0,0,0.08)]">

                        {/* Heading */}

                        <div className="mb-8">

                            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
                                GET IN TOUCH
                            </span>

                            <h3 className="mt-5 text-3xl font-bold text-gray-900">
                                Start Your Project
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Fill in your details and we'll contact you within 24 hours.
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-6"
                        >

                            {/* Name */}

                            <div>

                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    {...register("name", {
                                        required: "Name is required",
                                    })}
                                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />

                                {errors.name && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.name.message}
                                    </p>
                                )}

                            </div>

                            {/* Email */}

                            <div>

                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    {...register("email", {
                                        required: "Email is required",
                                    })}
                                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />

                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.email.message}
                                    </p>
                                )}

                            </div>

                            {/* Budget */}

                            <div>

                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Project Budget
                                </label>

                                <select
                                    {...register("budget", {
                                        required: "Budget is required",
                                    })}
                                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                >

                                    <option value="">Select Budget</option>
                                    <option value="₹10k - ₹25k">₹10k - ₹25k</option>
                                    <option value="₹25k - ₹50k">₹25k - ₹50k</option>
                                    <option value="₹50k - ₹1L">₹50k - ₹1L</option>
                                    <option value="₹1L+">₹1L+</option>

                                </select>

                                {errors.budget && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.budget.message}
                                    </p>
                                )}

                            </div>

                            {/* Message */}

                            <div>

                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Project Details
                                </label>

                                <textarea
                                    rows={5}
                                    placeholder="Tell us about your project..."
                                    {...register("message", {
                                        required: "Message is required",
                                    })}
                                    className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />

                                {errors.message && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.message.message}
                                    </p>
                                )}

                            </div>

                            {/* Button */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
                            >

                                {loading ? (
                                    <>
                                        <LoaderCircle
                                            size={20}
                                            className="animate-spin"
                                        />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Inquiry
                                        <ArrowRight size={20} />
                                    </>
                                )}

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Contact;