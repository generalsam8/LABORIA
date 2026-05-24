import { FaHeartbeat, FaUserMd, FaLaptopMedical, FaBriefcaseMedical, FaClinicMedical, FaPumpMedical } from 'react-icons/fa'

function Services() {

  const services = [
    {
      icon: <FaHeartbeat size={40} />,
      title: 'Cardiology',
      text: 'Professional heart treatment and consultation.'
    },
    {
      icon: <FaUserMd size={40} />,
      title: 'Doctors',
      text: 'Experienced and qualified medical experts.'
    },
    {
      icon: <FaLaptopMedical size={40} />,
      title: 'Diagnostic',
      text: 'Comprehensive diagnostic services for accurate assessment.'
    }, 
    {
      icon: <FaBriefcaseMedical size={40} />,
      title: 'Specialized Care',
      text: 'Tailored medical care for specific conditions and needs.'
    },
     {
      icon: <FaClinicMedical size={40} />,
      title: 'Incredible Facilities',
      text: 'Modern facilities for the best patient experience.'
    },
     {
      icon: <FaPumpMedical size={40} />,
      title: 'Emergency Services',
      text: '24/7 emergency care for urgent medical situations.'
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide world-class medical services with modern facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (
              <div key={service.title}
              className="bg-blue-50 p-8 rounded-3xl hover:shadow-xl transition"
            >
              <div className="text-blue-600 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services