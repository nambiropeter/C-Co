import { CONTACT } from '../data/siteContent';

export default function AboutSection() {
    return (
        <section id="about" aria-labelledby="about-title">
            <div className="container two-col">
                <div>
                    <h2 className="sub-title" id="about-title">About the firm</h2>
                    <p>
                        Mamati and Company Advocates is a law firm based at Timau Plaza in Nairobi. Chebosi
                        Mamati is the senior partner and handles the firm&rsquo;s matters directly.
                    </p>
                    <p>
                        The firm advises individuals, entrepreneurs and established businesses, and takes on
                        matters from across Kenya.
                    </p>
                </div>
                <dl className="facts">
                    <div>
                        <dt>Senior partner</dt>
                        <dd>Chebosi Mamati</dd>
                    </div>
                    <div>
                        <dt>Office</dt>
                        <dd>Timau Plaza, 6th Floor, Wing B, Nairobi</dd>
                    </div>
                    <div>
                        <dt>Clients</dt>
                        <dd>Individuals, families and businesses</dd>
                    </div>
                    <div>
                        <dt>Getting started</dt>
                        <dd>
                            Call <a href={`tel:${CONTACT.phoneDial}`}>{CONTACT.phoneDisplay}</a> or email a
                            short summary of your matter to{' '}
                            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                        </dd>
                    </div>
                </dl>
            </div>
        </section>
    );
}
