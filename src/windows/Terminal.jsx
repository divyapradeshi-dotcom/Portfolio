import WindowWrapper from "#hoc/windowWrapper.jsx";
import { techStack } from "#constants/index.js";
import {
    BrainCircuit,
    Check,
    Code2,
    Database,
    LayoutTemplate,
    Server,
    Wrench,
    Flag,
} from "lucide-react";
import {WindowControls} from "#components/index.js";

const Terminal = () => {
    const categoryIcons = {
        "Languages": Code2,
        "Frontend Development": LayoutTemplate,
        "Backend Development": Server,
        "AI/ML": BrainCircuit,
        "Databases": Database,
        "Tools & Technologies": Wrench,
    };

    return (
        <>
            <div id="window-header">
                <WindowControls target="terminal" />
                <h2>Tech Stack</h2>
            </div>

            <div className="techstack">
                <p>
                    <span className="font-bold">Divya :) </span>
                    My Tech Stack
                </p>

                <div className="skills-grid">
                    {techStack.map(({ category, items }) => {
                        const CategoryIcon = categoryIcons[category];
                        return (
                            <article className="skill-card" key={category}>
                                <h3>
                                    <CategoryIcon size={18} aria-hidden="true" />
                                    {category}
                                </h3>
                                <div className="skill-items">
                                    {items.map((item) => (
                                        <span key={item}>{item}</span>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* footer */}
                <div className="footnote mt-4 text-sm">
                    <p className="flex items-center gap-2">
                        <Check size={16} />
                        6 of 6 stacks loaded successfully (100%)
                    </p>

                    <p className="flex items-center gap-2 text-black">
                        <Flag size={14} fill="black" />
                        Render time: 6ms
                    </p>
                </div>
            </div>
        </>
    );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");
export default TerminalWindow;
