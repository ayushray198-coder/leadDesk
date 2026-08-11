import {
  LayoutDashboard,
  Users,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: LayoutDashboard,
    title: "Dashboard",
    description: "Manage all your leads from one centralized dashboard.",
  },
  {
    id: 2,
    icon: Users,
    title: "Lead Tracking",
    description: "Track every lead from New to Closed with ease.",
  },
  {
    id: 3,
    icon: BarChart3,
    title: "Analytics",
    description: "Monitor business growth with simple reports.",
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: "Secure Access",
    description: "OTP verification and JWT authentication.",
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-gray-100 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-16 text-center">

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
            FEATURES
          </span>

          <h2 className="mt-5 text-4xl font-bold text-gray-900">
            Everything You Need
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Powerful tools to capture, manage and grow your customer
            leads without any complexity.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">

                  <Icon size={24} />

                </div>

                <h3 className="text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-7 text-gray-500">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Features;