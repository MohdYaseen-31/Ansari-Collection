// Generate 50 products dynamically
const products = [
  { id: 1, name: "Performance Brake Pads", price: 89.99, img: "https://images.unsplash.com/photo-1526170375885-4d8bd48a4ebf?w=300", desc: "High quality ceramic brake pads for all vehicles", category: "Brakes" },
  { id: 2, name: "Oil Filter Kit", price: 24.99, img: "https://images.unsplash.com/photo-1502877338535-766e3a6052c0?w=300", desc: "Premium oil filtration system", category: "Filters" },
  { id: 3, name: "Air Intake", price: 199.99, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300", desc: "High performance cold air intake", category: "Engine" },
  { id: 4, name: "Drilled Brake Rotors", price: 249.99, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300", desc: "Ventilated drilled rotors for better heat dissipation", category: "Brakes" },
  { id: 5, name: "Iridium Spark Plugs", price: 79.99, img: "https://images.unsplash.com/photo-1614699883806-62cc4a4a83b2?w=300", desc: "Long-life iridium spark plugs - set of 6", category: "Engine" },
  { id: 6, name: "Car Battery", price: 129.99, img: "https://images.unsplash.com/photo-1613502397821-772e9d8bb49b?w=300", desc: "Heavy duty 12V maintenance-free battery", category: "Battery" },
  { id: 7, name: "Timing Belt Kit", price: 189.99, img: "https://images.unsplash.com/photo-1502877338535-766e3a6052c0?w=300", desc: "Complete timing belt replacement kit", category: "Engine" },
  { id: 8, name: "Performance Tires", price: 599.99, img: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300", desc: "All-season ultra high performance tires", category: "Tyres" },
  { id: 9, name: "Shock Absorbers", price: 349.99, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300", desc: "Gas-charged monotube shock absorbers", category: "Suspension" },
  { id: 10, name: "Wiper Blades", price: 39.99, img: "https://images.unsplash.com/photo-1558618047-3c8c76bbb17e?w=300", desc: "Premium all-weather silicone wiper blades", category: "Other" },
  { id: 11, name: "Headlight Bulbs", price: 59.99, img: "https://images.unsplash.com/photo-1566472031773-66a29c5d8a5a?w=300", desc: "LED headlight bulbs - brighter and longer lasting", category: "Other" },
  { id: 12, name: "Exhaust Muffler", price: 299.99, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300", desc: "Performance stainless steel muffler", category: "Engine" },
  { id: 13, name: "Fuel Filter", price: 19.99, img: "https://images.unsplash.com/photo-1502877338535-766e3a6052c0?w=300", desc: "High flow fuel filter", category: "Filters" },
  { id: 14, name: "Alternator", price: 279.99, img: "https://images.unsplash.com/photo-1607580602278-b35e0455be59?w=300", desc: "High output 130A alternator", category: "Charger" },
  { id: 15, name: "Radiator Hose", price: 34.99, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300", desc: "Heavy duty silicone radiator hose", category: "Engine" },
  { id: 16, name: "Thermostat", price: 29.99, img: "https://images.unsplash.com/photo-1614699883806-62cc4a4a83b2?w=300", desc: "OEM replacement thermostat", category: "Engine" },
  { id: 17, name: "Water Pump", price: 89.99, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300", desc: "Mechanical water pump", category: "Engine" },
  { id: 18, name: "Serpentine Belt", price: 49.99, img: "https://images.unsplash.com/photo-1526170375885-4d8bd48a4ebf?w=300", desc: "Multi-rib serpentine belt", category: "Engine" },
  { id: 19, name: "Power Steering Fluid", price: 14.99, img: "https://images.unsplash.com/photo-1585384312237-7d97dc0e295e?w=300", desc: "Synthetic power steering fluid - 1 quart", category: "Oil" },
  { id: 20, name: "Brake Fluid", price: 12.99, img: "https://images.unsplash.com/photo-1585384312237-7d97dc0e295e?w=300", desc: "DOT 4 high performance brake fluid", category: "Oil" },
  { id: 21, name: "Engine Oil", price: 39.99, img: "https://images.unsplash.com/photo-1588228493474-94e1c7b79e95?w=300", desc: "Full synthetic 5W-30 motor oil - 5 quarts", category: "Oil" },
  { id: 22, name: "Transmission Fluid", price: 89.99, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300", desc: "Automatic transmission fluid - case of 12", category: "Oil" },
  { id: 23, name: "Coolant", price: 22.99, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300", desc: "50/50 pre-mixed antifreeze coolant", category: "Oil" },
  { id: 24, name: "LED Tail Lights", price: 149.99, img: "https://images.unsplash.com/photo-1566472031773-66a29c5d8a5a?w=300", desc: "Plug and play LED tail light assembly", category: "Other" },
  { id: 25, name: "Fog Lights", price: 79.99, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300", desc: "High intensity LED fog lights", category: "Other" },
  { id: 26, name: "Control Arms", price: 199.99, img: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300", desc: "Adjustable control arms for lowered vehicles", category: "Suspension" },
  { id: 27, name: "Sway Bar Links", price: 69.99, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300", desc: "Heavy duty polyurethane sway bar links", category: "Suspension" },
  { id: 28, name: "Wheel Bearings", price: 159.99, img: "https://images.unsplash.com/photo-1502877338535-766e3a6052c0?w=300", desc: "Complete wheel bearing and hub assembly", category: "Other" },
  { id: 29, name: "CV Axle", price: 189.99, img: "https://images.unsplash.com/photo-1526170375885-4d8bd48a4ebf?w=300", desc: "Remanufactured CV axle shaft", category: "Other" },
  { id: 30, name: "Ball Joints", price: 99.99, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300", desc: "Premium press-in ball joints", category: "Suspension" },
  { id: 31, name: "Tie Rod Ends", price: 59.99, img: "https://images.unsplash.com/photo-1614699883806-62cc4a4a83b2?w=300", desc: "Outer tie rod ends - pair", category: "Suspension" },
  { id: 32, name: "Strut Mounts", price: 79.99, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300", desc: "OEM replacement strut mounts", category: "Suspension" },
  { id: 33, name: "Catalytic Converter", price: 399.99, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300", desc: "Direct fit catalytic converter", category: "Engine" },
  { id: 34, name: "Oxygen Sensor", price: 89.99, img: "https://images.unsplash.com/photo-1566472031773-66a29c5d8a5a?w=300", desc: "Wideband oxygen sensor", category: "Engine" },
  { id: 35, name: "Mass Air Flow Sensor", price: 129.99, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300", desc: "Calibrated MAF sensor", category: "Engine" },
  { id: 36, name: "Throttle Body", price: 249.99, img: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300", desc: "Electronic throttle body assembly", category: "Engine" },
  { id: 37, name: "EGR Valve", price: 179.99, img: "https://images.unsplash.com/photo-1502877338535-766e3a6052c0?w=300", desc: "Electronic EGR valve", category: "Engine" },
  { id: 38, name: "PCV Valve", price: 19.99, img: "https://images.unsplash.com/photo-1526170375885-4d8bd48a4ebf?w=300", desc: "PCV valve replacement", category: "Engine" },
  { id: 39, name: "Distributor Cap", price: 34.99, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300", desc: "High voltage distributor cap", category: "Engine" },
  { id: 40, name: "Rotor Wires", price: 49.99, img: "https://images.unsplash.com/photo-1614699883806-62cc4a4a83b2?w=300", desc: "8mm performance ignition wires", category: "Engine" },
  { id: 41, name: "Coil Pack", price: 99.99, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300", desc: "COP coil on plug ignition coils", category: "Engine" },
  { id: 42, name: "Camshaft Sensor", price: 69.99, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300", desc: "Variable timing camshaft sensor", category: "Engine" },
  { id: 43, name: "Crankshaft Sensor", price: 79.99, img: "https://images.unsplash.com/photo-1566472031773-66a29c5d8a5a?w=300", desc: "Crank position sensor", category: "Engine" },
  { id: 44, name: "MAP Sensor", price: 59.99, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300", desc: "Manifold absolute pressure sensor", category: "Engine" },
  { id: 45, name: "TPS Sensor", price: 49.99, img: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300", desc: "Throttle position sensor", category: "Engine" },
  { id: 46, name: "Knock Sensor", price: 39.99, img: "https://images.unsplash.com/photo-1502877338535-766e3a6052c0?w=300", desc: "Engine knock sensor", category: "Engine" },
  { id: 47, name: "Cam Sensor Gasket", price: 14.99, img: "https://images.unsplash.com/photo-1526170375885-4d8bd48a4ebf?w=300", desc: "Camshaft position sensor gasket", category: "Engine" },
  { id: 48, name: "Valve Cover Gasket", price: 59.99, img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300", desc: "Multi-layer steel valve cover gasket", category: "Engine" },
  { id: 49, name: "Head Gasket", price: 129.99, img: "https://images.unsplash.com/photo-1614699883806-62cc4a4a83b2?w=300", desc: "MLS head gasket set", category: "Engine" },
  { id: 50, name: "Turbocharger", price: 999.99, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300", desc: "Garrett GT series turbocharger", category: "Engine" }
];

document.addEventListener('DOMContentLoaded', function() {
  const productsGrid = document.getElementById('products-grid');
  
  function getCategory(name) {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('battery')) return 'Battery';
    if (lowerName.includes('alternator') || lowerName.includes('charger')) return 'Charger';
    if (lowerName.includes('tyre') || lowerName.includes('tire')) return 'Tyres';
    if (lowerName.includes('brake')) return 'Brakes';
    if (lowerName.includes('engine') || lowerName.includes('oil')) return 'Engine';
    if (lowerName.includes('suspension') || lowerName.includes('shock')) return 'Suspension';
    if (lowerName.includes('filter')) return 'Filters';
    return 'Other';
  }
  
  // Filter buttons
  document.querySelectorAll('.category-filter').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.category-filter').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      const category = this.dataset.category;
      const filtered = category === 'All' ? products : products.filter(p => getCategory(p.name) === category);
      
      productsGrid.innerHTML = '';
      filtered.forEach(product => {
        const colDiv = document.createElement('div');
        colDiv.className = 'col-lg-4 col-md-6';
        colDiv.innerHTML = `
          <div class="card product-card h-100">
            <div class="product-img" style="background-image: url('${product.img}');"></div>
            <div class="card-body">
              <h5 class="product-title">${product.name}</h5>
              <p class="card-text small">${product.desc}</p>
              <div class="d-flex justify-content-between align-items-center">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="btn btn-primary add-to-cart btn-sm" data-product="${product.id}">Add</button>
              </div>
            </div>
          </div>
        `;
        productsGrid.appendChild(colDiv);
      });

      // Re-attach event listeners for new buttons
      document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
          const productId = this.dataset.product || 'unknown';
          alert(`Added ${this.closest('.card').querySelector('.product-title').textContent} to cart! (Demo)`);
        });
      });
    });
  });

  // Initial load
  document.querySelector('[data-category="All"]').click();
});

