const titles = {
  "/": "TransNusa Logistics - Professional Cargo and Freight Services",
  "/about": "About TransNusa Logistics - Reliable Logistics Partner",
  "/services": "Logistics Services - Cargo, Freight, Trucking, Warehouse",
  "/fleet": "Fleet Options - Trucks, Courier, Cold Chain Vehicles",
  "/coverage": "Coverage Area - Logistics Routes Across Indonesia",
  "/testimonials": "Client Testimonials - TransNusa Logistics",
  "/contact": "Contact TransNusa Logistics - Request a Quote",
};

export function getPageTitle(pathname) {
  return titles[pathname] || titles["/"];
}
