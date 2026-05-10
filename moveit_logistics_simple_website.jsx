export default function MoveItLogisticsWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/mnt/data/moveit logo.png"
              alt="Move It Logistics"
              className="h-14 w-auto rounded-lg"
            />
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-yellow-600 transition-colors">About</a>
            <a href="#services" className="hover:text-yellow-600 transition-colors">Services</a>
            <a href="#operations" className="hover:text-yellow-600 transition-colors">Operations</a>
            <a href="#contact" className="hover:text-yellow-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-yellow-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-yellow-500 bg-yellow-100 px-4 py-1 text-sm font-medium text-yellow-800 mb-6">
              Serving South India Since 2007
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              Reliable EXIM
              <span className="text-yellow-500"> Container </span>
              Logistics
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-2xl">
              MOVE IT LOGISTICS specializes in import/export container transportation,
              shipment coordination, and logistics operations across South India.
              We provide dependable logistics support through dedicated vendor fleets,
              compliance-focused operations, and real-time coordination.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-black text-white px-6 py-3 font-medium hover:opacity-90 transition"
              >
                Contact Us
              </a>

              <a
                href="#services"
                className="rounded-2xl border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100 transition"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            <img
              src="/mnt/data/moveit logo.png"
              alt="Move It Logistics Logo"
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="text-4xl font-bold mb-6">About MOVE IT LOGISTICS</h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Established in 2007, MOVE IT LOGISTICS is a Bengaluru-based EXIM logistics
              service provider specializing in container transportation and operational
              coordination across South India.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              We manage import and export cargo transportation from Chennai to multiple
              destinations through dedicated vendor fleets and logistics partners. Our
              expertise includes handling 20’ containers, 40’ containers, Flat Rack,
              Open Top, and specialized cargo movement.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">Our Services</h2>
            <p className="mt-4 text-lg text-gray-600">
              Comprehensive logistics coordination for EXIM cargo operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'EXIM Cargo Transportation',
              'Container Movement Coordination',
              'Vendor Fleet Management',
              'Shipment Tracking & Delivery Coordination',
              'Vehicle Compliance Monitoring',
              'Customs Brokerage Coordination',
            ].map((service) => (
              <div
                key={service}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition"
              >
                <div className="h-12 w-12 rounded-2xl bg-yellow-100 mb-5" />
                <h3 className="text-xl font-semibold mb-3">{service}</h3>
                <p className="text-gray-600 leading-relaxed">
                  Professional operational support and coordination tailored for
                  containerized logistics and transportation requirements.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operations */}
      <section id="operations" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <h2 className="text-4xl font-bold mb-6">Operational Strength</h2>

            <div className="space-y-6">
              <div className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold mb-2">South India Operations</h3>
                <p className="text-gray-600">
                  Specialized EXIM cargo movement from Chennai to key destinations across South India.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold mb-2">Trusted Industry Relationships</h3>
                <p className="text-gray-600">
                  Long-standing coordination with customs brokers, freight forwarders,
                  and manufacturing-related logistics operations.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold mb-2">Digital Transformation</h3>
                <p className="text-gray-600">
                  Currently implementing digital shipment visibility, compliance monitoring,
                  and operational tracking workflows through centralized systems.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-black text-white rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-bold mb-8">Why Choose Us</h3>

            <div className="space-y-5 text-lg">
              <div>✔ Serving logistics industry since 2007</div>
              <div>✔ Specialized EXIM container transportation</div>
              <div>✔ Operational focus on compliance & coordination</div>
              <div>✔ Dedicated vendor fleet ecosystem</div>
              <div>✔ Customer-focused shipment visibility</div>
              <div>✔ Reliable South India logistics network</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Contact Us</h2>

          <p className="text-lg text-gray-600 mb-12">
            For logistics coordination, shipment movement, and operational support.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-semibold mb-6">Bengaluru Office</h3>

              <div className="space-y-4 text-gray-700">
                <p>
                  No. 7, Ground Floor, 10th Cross,<br />
                  Munnekolala, Marathahalli Post,<br />
                  Bengaluru – 560037
                </p>

                <p>
                  <strong>Mobile:</strong><br />
                  +91 9886566234<br />
                  +91 9886646386
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-semibold mb-6">Email & Compliance</h3>

              <div className="space-y-4 text-gray-700 break-words">
                <p>
                  <strong>Email:</strong><br />
                  naveen@moveitlogistics.com<br />
                  aruna@moveitlogistics.com
                </p>

                <p>
                  <strong>GSTIN:</strong><br />
                  29AAOFM9002E1Z6
                </p>

                <p>
                  <strong>MSME/Udyam:</strong><br />
                  UDYAM-KR-03-0260462
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <div className="font-semibold text-lg">MOVE IT LOGISTICS</div>
            <div className="text-gray-400 text-sm mt-1">
              EXIM Container Transportation & Logistics Coordination
            </div>
          </div>

          <div className="text-sm text-gray-400">
            © 2025 MOVE IT LOGISTICS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
