import { CalendarDays } from 'lucide-react';
export default function BrandLoader({ overlay = false, message = 'Bringing the community together...' }) { return <div className={overlay ? 'brand-loader overlay' : 'brand-loader'}><div className="loader-mark"><CalendarDays/><i/><i/><i/></div><strong>Gatherly</strong><p>{message}</p><div className="loader-dots"><span/><span/><span/></div></div>; }
export function InlineLoader() { return <span className="inline-loader" aria-label="Loading"/>; }
