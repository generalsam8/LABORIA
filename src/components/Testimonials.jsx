function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Michael Johnson",
      role: "Patient",
      text: "Excellent medical service with professional doctors and friendly staff. Highly recommended!",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "Patient",
      text: "I felt cared for from the moment I walked in. The doctors explained everything clearly.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 3,
      name: "David Chen",
      role: "Patient",
      text: "Fast appointment booking and zero wait time. Modern facilities and great care.",
      avatar: "https://randomuser.me/api/portraits/men/65.jpg"
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      role: "Patient",
      text: "The pediatric team was amazing with my daughter. Very patient and kind.",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      id: 5,
      name: "James Wilson",
      role: "Patient",
      text: "Had surgery here last month. Recovery went smoothly thanks to the excellent post-op care.",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg"
    },
    {
      id: 6,
      name: "Olivia Brown",
      role: "Patient",
      text: "Clean environment, professional staff, and affordable treatment plans.",
      avatar: "https://randomuser.me/api/portraits/women/12.jpg"
    },
    {
      id: 7,
      name: "Robert Taylor",
      role: "Patient",
      text: "24/7 emergency service saved my life. Forever grateful to Dr. Ahmed and the team.",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
      id: 8,
      name: "Sophia Martinez",
      role: "Patient",
      text: "Online consultation was so convenient. Got my prescription the same day.",
      avatar: "https://randomuser.me/api/portraits/women/33.jpg"
    },
    {
      id: 9,
      name: "William Anderson",
      role: "Patient",
      text: "Best dental care I’ve ever had. Painless procedure and great follow-up.",
      avatar: "https://randomuser.me/api/portraits/men/55.jpg"
    },
    {
      id: 10,
      name: "Ava Thomas",
      role: "Patient",
      text: "The physiotherapy department helped me recover mobility after my accident.",
      avatar: "https://randomuser.me/api/portraits/women/25.jpg"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">What Our Patients Say</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-blue-50 p-8 rounded-3xl shadow-lg text-left">
              <p className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={review.avatar} 
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xl font-bold text-blue-600">{review.name}</h4>
                  <p className="text-gray-500 text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials