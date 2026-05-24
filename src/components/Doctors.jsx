import doctor1 from '../assets/images/doctor1.jpg'
import doctor2 from '../assets/images/doctor2.jpg'
import doctor3 from '../assets/images/doctor3.jpg'
import doctor4 from '../assets/images/doctor4.jpg'
import doctor5 from '../assets/images/doctor5.jpg'
//import doctor6 from '../assets/images/doctor6.jpg'

function Doctors() {
  const doctors = [
    {
      name: 'Dr. general Diginity',
      role: 'Cardiologist',
      image: doctor1
    },
    {
      name: 'Dr. General Blast',
      role: 'Dentist',
      image: doctor2
    },
    {
      name: 'Dr. General Samuel',
      role: 'Neurologist',
      image: doctor3
    },
    {
      name: 'Dr. General Chibueze',
      role: 'Pediatrician',
      image: doctor4
    },
    {
      name: 'Dr. General Uchechi',
      role: 'Orthopedic Surgeon',
      image: doctor5
    },
    // {
    //   name: 'Dr. General Lucky',
    //   role: 'Dermatologist',
    //   image: doctor6
    // }
  ]

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Doctors</h2>
          <p className="text-gray-600">Meet our professional medical experts.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src={doctor.image} 
                alt={doctor.name}
                className="w-full h-72 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-gray-900">{doctor.name}</h3>
                <p className="text-blue-600 font-medium mt-2">{doctor.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Doctors