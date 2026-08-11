import {
  Database,
  Users,
  Activity,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Database,
    title: "Capture Leads",
    description: "Collect and organize every client inquiry effortlessly.",
  },
  {
    id: 2,
    icon: Users,
    title: "Lead Management",
    description: "Manage all your leads from one beautiful dashboard.",
  },
  {
    id: 3,
    icon: Activity,
    title: "Track Status",
    description: "Move leads from New to Closed with one click.",
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: "Secure Access",
    description: "Protected login with OTP verification and JWT.",
  },
];

const HeroFeatureStrip = () => {
  return (
    <section className="bg-white  border-y border-gray-200 ">
      <div className="mx-auto w-full max-w-[80vw] ">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className={`flex gap-2 px-8 py-10 transition-all duration-300 hover:bg-gray-50 ${
                  index !== features.length - 1
                    ? "lg:border-r border-gray-200"
                    : ""
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">

                  <Icon size={24} />

                </div>

                <div>

                  <h3 className="text-xl font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-7 text-gray-500">
                    {item.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default HeroFeatureStrip;