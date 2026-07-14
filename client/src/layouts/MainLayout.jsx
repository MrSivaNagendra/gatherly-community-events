import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ScrollToTop from '../components/common/ScrollToTop';
import Chatbot from '../components/common/Chatbot'; import CursorEffects from '../components/common/CursorEffects';
import RouteLoader from '../components/common/RouteLoader';
export default function MainLayout() { const location = useLocation(); return <><ScrollToTop/><RouteLoader/><CursorEffects/><div className="ambient-bg" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div><Navbar/><main><div className="page-transition" key={location.pathname}><Outlet/></div></main><Footer/><Chatbot/></>; }
