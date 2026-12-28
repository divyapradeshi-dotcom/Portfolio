import React from "react";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import { socials } from "#constants/index.js";
import { WindowControls } from "#components/index.js";

const Contact = () => {
    return (
        <>
            <div id="window-header">
                <WindowControls target="contact" />
                <h2>Contact Me</h2>
            </div>

            <div className="p-5 space-y-5">
                <h3>Let’s Connect</h3>

                <div className="contact-details">
                    <a href="tel:8080374156" className="font-mono text-sm hover:underline">
                        <strong>Phone:</strong> 8080374156
                    </a>
                    <a href="mailto:divyapradeshi@gmail.com" className="font-mono text-sm hover:underline">
                        <strong>Email:</strong> divyapradeshi@gmail.com
                    </a>
                    <a href="mailto:divya.s.pardeshi@cumminscollege.in" className="font-mono text-sm hover:underline">
                        <strong>College Email:</strong> divya.s.pardeshi@cumminscollege.in
                    </a>
                </div>

                <ul>
                    {socials.map(({ id, bg, link, icon, text }) => (
                        <li key={id} style={{ backgroundColor: bg }}>
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={text}
                            >
                                <img src={icon} alt={text} className="size-5" />
                                <p>{text}</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
