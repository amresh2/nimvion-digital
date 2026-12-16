import Link from "next/link";
export default function ServiceCard({service}:{service:{slug:string;number:string;title:string;short:string}}) { return <Link href={`/services/${service.slug}`} className="service-card"><span className="card-number">{service.number}</span><div><h3>{service.title}</h3><p className="muted">{service.short}</p></div><span className="card-arrow">↗</span></Link> }
