/* STRUKT — Publications data. ADD A PUBLICATION = add one object to this array.
   type must be one of TYPES (drives the filter chips). Newest first. See CONTENT-GUIDE.md */
window.STRUKT_PUBLICATIONS_TYPES = [
  "Frameworks","Practice Guides","Reports","Research Papers",
  "White Papers","Working Papers","Position Papers","Annual Reports"
];
window.STRUKT_PUBLICATIONS = [
  { code:"DDOF-01", type:"Frameworks",      title:"Digital Delivery Operational Framework", sub:"Edition 3", date:"06.26", href:"framework.html?id=ddof-01" },
  { code:"RPT-04",  type:"Reports",         title:"Information readiness across the built environment", sub:"", date:"06.26", href:"publication.html?id=rpt-04" },
  { code:"RP-14",   type:"Research Papers", title:"The maturity of Digital Delivery, 2026", sub:"A 240-organisation baseline study", date:"06.26", href:"publication.html?id=rp-14" },
  { code:"WP-22",   type:"White Papers",    title:"Closing the governance gap in capital delivery", sub:"", date:"05.26", href:"publication.html?id=wp-22" },
  { code:"PG-07",   type:"Practice Guides", title:"Practice Guide: establishing decision rights", sub:"", date:"04.26", href:"publication.html?id=pg-07" },
  { code:"AR-03",   type:"Annual Reports",  title:"STRUKT Annual Report 2025", sub:"", date:"02.26", href:"publication.html?id=ar-03" },
  { code:"POS-05",  type:"Position Papers", title:"Position: Digital Delivery as professional practice", sub:"", date:"01.26", href:"publication.html?id=pos-05" }
];