import React from 'react'
import { WindowControls } from "#components/index.js";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import { Download, ExternalLink } from 'lucide-react';
import { asset } from "../utils/assetPath.js";

const resumes = [
    {
        title: "Data Science Resume",
        description: "Data Science, Machine Learning, AI, and Data Analytics.",
        file: "data_sc.pdf",
    },
    {
        title: "Full Stack with Data",
        description: "Full Stack Development, Frontend, Backend, and Data Technologies.",
        file: "Flu_data.pdf",
    },
    {
        title: "Mobile Application Resume",
        description: "Native Mobile Application Development and Mobile Technologies.",
        file: "native_resume.pdf",
    },
];


const Resume = () => {
    return (
        <>
        <div id="window-header">
            <WindowControls target="resume" />
            <h2>Resumes</h2>
            <div className="w-5" />
        </div>
        <div className="resume-list">
            {resumes.map(({ title, description, file }) => {
                const fileUrl = asset(`/files/${file}`);
                return (
                    <article className="resume-card" key={title}>
                        <div>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </div>
                        <div className="resume-actions">
                            <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink size={15} />
                                View Resume
                            </a>
                            <a href={fileUrl} download={file}>
                                <Download size={15} />
                                Download Resume
                            </a>
                        </div>
                    </article>
                );
            })}
        </div>
        </>
    )
}


const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;
