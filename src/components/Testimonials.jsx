import React from 'react';

export default function Testimonials() {
  const testimonials = [
    { name: 'James Smith', role: 'Entrepreneur', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdUIbvVVSni-JBTCQv9NpS0cKq-z_3mPAiFVabfxAUvphxLNN__ODtbdX5cyFvlT_N-rzcOZillmQoaWtKZfJxJ4Bo3-L-7m--bxriSHd_Co1wyd0QEt6h40rZ5YoyGMtQY6HNzECKYpyecHO2AJgQ0F5j4hLCfgvwCmg9_96F2eLPtPJ4AC2EqrCgV8Wo5wp_UyjDdWQMULTRJHMmVLXlbMY8N32TmvnUt7RsQmOqNBYp-ukBxZuqHcxXHL_eVu2hhascsxbyJuo', scale: false },
    { name: 'James Smith', role: 'Entrepreneur', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9xSOrfYDhMr8qmSutwwVq7KhQBnXMoVSBh3F7E05QEDkhe1knsPUkDV70UwMR40eE8AVB5r6fdB9nYqyo_iVjUqzRky1N3KrhSsxDUhD4d5Iz_P4oJNULHdq2k0c7zfHapf12az_5Auspnq_Ft4Ob8fLrs0b2tnYtJO5I3MssETyDulvPupVz3Ru70GnpKzYiQw19QzYif3EMcSYGJt-DiIMN8yURZsQ4SE58ssmTAPX5VhmQ30CQM45gGZ3N8uHDjclKYH9xST8', scale: true },
    { name: 'James Smith', role: 'Entrepreneur', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvxcERE1t6rK5rbO4bJKZa62sPsiogHveggNsTywTXP6s_dni6eZElmKP6qkrtfxk5C3vPvW5KWUHhokkEzJkLtGOzddJ4ia6LMGcAR0oxXUmj8p7HQTRE_OdXzigMSxMQNv2YWf3EAZTimEG5cFJvBjeXSPVM73eDCDFw_EWyAwR23JHWIex72hdZrH02PZ-jfuucfKjCn_e1CJBzEx7jroD26nfcHFK-HcQKGaZYGlL5sEig-QfSj6JdJ2iGQBT0NnEYteX6q8w', scale: false },
  ];

  return (
    <section className="py-20 px-6 lg:px-20 bg-coffee-light">
      <div className="text-center mb-16">
        <p className="uppercase tracking-widest text-xs mb-2">Come and Join</p>
        <h2 className="text-3xl lg:text-4xl text-coffee-dark uppercase tracking-widest">Our Happy Customers</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((test, idx) => (
          <div key={idx} className={`bg-white p-8 rounded-2xl shadow-sm border border-coffee-accent/20 ${test.scale ? 'scale-105' : ''}`}>
            <div className="flex items-center mb-4">
              <img alt="User" className="w-12 h-12 rounded-full mr-4" src={test.img} />
              <div>
                <h4 className="font-bold text-coffee-dark">{test.name}</h4>
                <p className="text-xs text-gray-400">{test.role}</p>
              </div>
            </div>
            <div className="flex text-yellow-400 mb-3 text-sm">★★★★★</div>
            <p className="text-sm text-gray-600 italic">"The best coffee experience I've had in years. The atmosphere is just as amazing as the latte art."</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-10 space-x-2">
        <div className="w-2 h-2 rounded-full bg-coffee-accent"></div>
        <div className="w-2 h-2 rounded-full bg-coffee-dark"></div>
        <div className="w-2 h-2 rounded-full bg-coffee-accent"></div>
      </div>
    </section>
  );
}
