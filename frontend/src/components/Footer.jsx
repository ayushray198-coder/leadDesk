import {
  ArrowUpRight,
  LayoutDashboard,
  Mail,
  
} from "lucide-react";

const links = [
  {
    title: "Home",
    href: "#home",
  },
  {
    title: "About",
    href: "#about",
  },
  {
    title: "Features",
    href: "#features",
  },
  {
    title: "Contact",
    href: "#contact",
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white">

                <LayoutDashboard size={24} />

              </div>

              <h2 className="text-3xl font-bold text-gray-900">
                LeadDesk
              </h2>

            </div>

            <p className="mt-6 max-w-sm leading-7 text-gray-600">
              Capture, organize and manage your business leads
              with a simple and modern CRM platform.
            </p>

            {/*  */}

          </div>

          {/* Navigation */}

          <div>

            <h3 className="mb-6 text-lg font-semibold text-gray-900">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {links.map((item) => (

                <li key={item.title}>

                  <a
                    href={item.href}
                    className="text-gray-600 transition hover:pl-2 hover:text-indigo-600"
                  >
                    {item.title}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-lg font-semibold text-gray-900">
              Contact
            </h3>

            <a
              href="mailto:support@leaddesk.com"
              className="flex items-center gap-3 text-gray-600 transition hover:text-indigo-600"
            >

              <Mail size={18} />

              support@leaddesk.com

            </a>

            <a
              href="/signup"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-lg"
            >

              Get Started

              <ArrowUpRight size={18} />

            </a>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 text-sm text-gray-500 md:flex-row">

          <p>
            © 2026 LeadDesk. All rights reserved.
          </p>

          <p>
            Built with React • Tailwind CSS • Node.js
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;