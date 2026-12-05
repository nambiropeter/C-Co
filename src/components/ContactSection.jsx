import { CONTACT } from '../data/siteContent';

export default function ContactSection({ officeMapUrl }) {
    return (
        <section id="contact" aria-labelledby="contact-title">
            <div className="container two-col">
                <div>
                    <h2 className="sub-title" id="contact-title">Contact</h2>
                    <dl className="facts">
                        <div>
                            <dt>Phone</dt>
                            <dd>
                                <a href={`tel:${CONTACT.phoneDial}`}>{CONTACT.phoneDisplay}</a>
                            </dd>
                        </div>
                        <div>
                            <dt>Email</dt>
                            <dd>
                                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                            </dd>
                        </div>
                    </dl>
                </div>
                <div>
                    <h2 className="sub-title">Office</h2>
                    <address>
                        Timau Plaza, 6th Floor, Wing B
                        <br />
                        P.O. Box 1015 &ndash; 00200
                        <br />
                        Nairobi, Kenya
                    </address>
                    <a
                        className="text-link"
                        href={officeMapUrl}
                        aria-label="Open the office location in Google Maps (opens in a new tab)"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Open in Google Maps
                    </a>
                </div>
            </div>
        </section>
    );
}
