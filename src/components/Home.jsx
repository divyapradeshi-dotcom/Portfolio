import React from "react";
import gsap from "gsap";
import { projectCategories } from "#constants/index.js";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import useWindowStore from "../../store/window.js";
import useLocationStore from "../../store/location.js";

gsap.registerPlugin(Draggable);

const Home = () => {
    const { setActiveLocation } = useLocationStore();
    const { openWindow } = useWindowStore();

    const handleOpenProjectFinder = (project) => {
        setActiveLocation(project);
        openWindow("finder");
    };

    useGSAP(() => {
        Draggable.create(".folder");
    }, []);

    return (
        <section id="home">
            <ul>
                {projectCategories.map((project) => (
                    <li
                        key={project.id}
                        className="group folder"
                        onClick={() => handleOpenProjectFinder(project)}
                    >
                        <img src={`${import.meta.env.BASE_URL}images/folder.png`} alt={project.name} />
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Home;
