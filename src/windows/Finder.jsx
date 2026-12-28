import React, {Fragment} from 'react'
import { Search } from "lucide-react";
import {WindowControls} from "#components/index.js";
import WindowWrapper from "#hoc/windowWrapper.jsx";
import {locations} from "#constants/index.js";
import useLocationStore from "../../store/location.js";
import clsx from "clsx";
import useWindowStore from "../../store/window.js";
import { projects } from "#constants/projects.js";
import { useState } from "react";
import { asset } from "../utils/assetPath.js";

const Finder = () => {
    const { openWindow} = useWindowStore();
    const { activeLocation, setActiveLocation } = useLocationStore();
    const [category, setCategory] = useState(null);
    const categories = ["Full Stack", "AI/ML", "Web", "Mobile", "Desktop"];
    const activeCategory = activeLocation?.type === "project-category"
        ? activeLocation.name
        : category;
    const filteredProjects = activeCategory
        ? projects.filter((project) => project.category === activeCategory)
        : projects;

    const openItem = (item) => {
        if (item.fileType === 'pdf') return openWindow("resume");
        if (item.kind === 'folder') return setActiveLocation(item);
        if (['fig', 'url'].includes(item.fileType) && item.href) return window.open(item.href, "_blank")
        openWindow(`${item.fileType}${item.kind}`, item);
    };

    const openProject = (project) => {
        openWindow("txtfile", {
            name: project.name,
            subtitle: project.subtitle,
            image: project.image,
            description: [project.description, `Problem: ${project.problem}`, `Solution: ${project.solution}`, `Learning: ${project.learning}`],
            features: project.features,
            techStack: project.techStack,
            status: project.category,
            liveUrl: project.liveUrl,
            githubUrl: project.githubUrl,
        });
    };

    const renderList = (name, items) =>
        <div>
            <h3>{name}</h3>
        <ul>
            {items.map((item) => (
        <li
            key={item.id}
            onClick={() => setActiveLocation(item)}
            className={clsx(
                item.id === activeLocation.id ? "active" : "not-active",
            )}>
            <img src={item.icon} className="w-4" alt={item.name}  />
            <p className="text-sm font-medium truncate">{item.name}</p>
        </li>
    ))}
        </ul>
        </div>




    return <>
        <div id="window-header">
            <WindowControls target="finder"/>
            <Search className="icon"/>
        </div>

        <div className="bg-white flex h-full">
            <div className="sidebar">
                        {renderList('Favorites', Object.values(locations))}
                        {renderList('Work',locations.work.children)}
            </div>
            {activeLocation?.type === "work" || activeLocation?.type === "project-category" ? (
                <div className="project-browser">
                    {activeCategory ? (
                        <>
                            {activeLocation?.type === "work" && (
                                <button type="button" className="project-back" onClick={() => setCategory(null)}>
                                    ← All Project Types
                                </button>
                            )}
                            <h3 className="project-folder-heading">{activeCategory}</h3>
                            <div className="project-folder-grid">
                                {filteredProjects.map((project) => (
                                    <button
                                        key={project.id}
                                        type="button"
                                        className="project-folder"
                                        onClick={() => openProject(project)}
                                        title={`Open ${project.name} project`}
                                    >
                                        <img src={asset("/images/folder.png")} alt="" />
                                        <span>{project.name}</span>
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            <h3 className="project-folder-heading">Project Types</h3>
                            <div className="project-folder-grid category-folders">
                                {categories.map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        className="project-folder"
                                        onClick={() => setCategory(item)}
                                        title={`Open ${item} projects`}
                                    >
                                        <img src={asset("/images/folder.png")} alt="" />
                                        <span>{item}</span>
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            ) : (
                <ul className="content">
                    {activeLocation?.children.map((item) => (
                        <li key={item.id} className={item.position} onClick={() => openItem(item)}>
                            <img src={item.icon} alt={item.name} />
                            <p>{item.name}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </>
};

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;
