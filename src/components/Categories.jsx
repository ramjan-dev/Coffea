import React from 'react';

export default function Categories() {
  const categories = [
    { name: 'Hot Coffee', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEfNnIJE1-BoFc6W9dcZV-9aBK0tN6BGYs5IJKNi_HutdwF_DHJ92rRjL4DYUN0WaYqQRzoIl9tanEOiIL8wmZm7hV2Iz8qRxQQWhNK9bJy-PzT97nwKV8m4FE_8Gn6LPafcs0Q50yA9vbn6ITWZBtU1qmmoQtznPpctxprOsyqhFGQRjPpSKSi4xGbmE_hVYkI8_Q8YVY-rUTW2N-i4qxTT50cXlxz6AD7BLwInzTr6ydQHbEtwrQTBw2VLs-fy21ULBJ__Qw2Oo' },
    { name: 'Cold Coffee', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsARveTeh3sC18DuBdN0XyooNArXcxxCStzevfaJDhR6aGaLR5dxxsMs8NcxAa9w9mcE5yV6lMqAFzh-GFOkln_0RXyv_aw2wiKLensWlrxtK0IKvMaD8ZM-ssuwrmC3LjdLFWiuQV-vnwh8ZUycCHZolPMBKm7hNwzwet7k0g2iaoVSxq6oO9qEs2_G7Rq1t8kQgP5hp6FN-hgymJSdvwdIy3SdOQdebMofuzcrCZMME4nyj16NSY9ZUbhgk-wa2bxCiIB1Vz0O4' },
    { name: 'Cup Coffee', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtRpPdqAW_uZRlKb6FXUmMse5e6WDZ1eKmYqK5GXdEPZvFETgRpSIcinorbaCM81oVoFQw88FNLsPI6n_QSw17x5d2vU2vPEP_NrM6Po8i3Th8SUud0fYHissNivEUyi_4sj092f3i_9yhTtJT7ONN-ra6_hiA90AJWq9KZbceLfehAKhrIwzIzS6FYENLt1D9i7uVr1YkfEBbEzpIhVqPm5CD5hHBa4rZZ1CAI47Wa-W4UoNj-EaovGoJEqFkpAhAgZ0sdic4A4I' },
    { name: 'Dessert', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDarQzp_-G4cpYWzMSZB-oXYH4mD4K-Hbx5VbuebIppKJ0VPXJkuXWsKnMF40d0xPDKU_Kwwcf-7b68Ar4f14Op8Zj_PqxFOoSpR3sUoZ0r3WeyTgLWvBRNcmWD4INZHSnsX1dEOy53fVb2Yz0ducZQuOxqlLOzR5seiyqcO_ZPCSyYTJ_RD4uR7zSm9uOMrGZBdaOzB-abO0i7C16KNb2zLawPu05k-JwbcQS0e83r9NVKpppfk20taZ6IjxI1BIlSDZI6Vo0Gcwk' },
  ];

  return (
    <section className="bg-coffee-cream py-10 px-6" data-purpose="categories">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category, idx) => (
          <div key={idx} className="category-card flex flex-col items-center p-4 cursor-pointer">
            <div className="bg-white p-4 rounded-full mb-3 shadow-sm">
              <img alt={category.name} className="w-10 h-10" src={category.icon} />
            </div>
            <span className="font-medium text-coffee-dark uppercase text-xs tracking-widest">{category.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
