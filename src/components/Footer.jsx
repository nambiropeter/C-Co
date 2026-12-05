import { CONTACT } from '../data/siteContent';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-inner">
                <p>&copy; {new Date().getFullYear()} Mamati and Company Advocates</p>
                <p>
                    Timau Plaza, Nairobi &middot; <a href={`tel:${CONTACT.phoneDial}`}>{CONTACT.phoneDisplay}</a>
                </p>
            </div>
        </footer>
    );
}
