import ResponsiveImage from './ResponsiveImage';
import { CONTACT, PARTNER_PORTRAIT, PARTNER_PORTRAIT_SIZES } from '../data/siteContent';

export default function HeroSection() {
    return (
        <section id="header" className="hero" aria-labelledby="hero-title">
            <div className="container hero-grid">
                <div className="hero-copy">
                    <p className="hero-tag">Advocates &middot; Nairobi, Kenya</p>
                    <h1 id="hero-title">Mamati and Company Advocates</h1>
                    <p className="hero-lead">
                        A Nairobi law firm led by senior partner Chebosi Mamati. We act for individuals,
                        families and businesses in disputes, company and commercial work, intellectual
                        property, family matters and property transactions.
                    </p>
                    <p className="hero-address">Timau Plaza, 6th Floor, Wing B, Nairobi</p>
                    <div className="hero-actions">
                        <a className="primary-btn" href={`tel:${CONTACT.phoneDial}`}>
                            Call {CONTACT.phoneDisplay}
                        </a>
                        <a className="secondary-btn" href={`mailto:${CONTACT.email}`}>
                            Email the firm
                        </a>
                    </div>
                </div>
                <figure className="hero-portrait">
                    <ResponsiveImage
                        image={PARTNER_PORTRAIT}
                        sizes={PARTNER_PORTRAIT_SIZES}
                        alt="Chebosi Mamati, senior partner of Mamati and Company Advocates"
                        loading="eager"
                    />
                    <figcaption>Chebosi Mamati, Senior Partner</figcaption>
                </figure>
            </div>
        </section>
    );
}
