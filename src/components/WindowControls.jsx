import React from 'react'
import useWindowStore from "../../store/window.js";

const WindowControls = ({ target }) => {
    const { closeWindow } = useWindowStore();

    const handleClose = (event) => {
        event.preventDefault();
        event.stopPropagation();
        closeWindow(target);
    };

    return (
        <div id="window-controls">
            <button
                type="button"
                className="close"
                aria-label={`Close ${target} window`}
                title="Close"
                onClick={handleClose}
            />
            <span className="minimize" aria-hidden="true" />
            <span className="maximize" aria-hidden="true" />
        </div>
    )
}
export default WindowControls;
