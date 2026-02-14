import React from 'react';
import './TopBar.css';

interface TopBarProps {
    projectName?: string;
    stepCurrent?: number;
    stepTotal?: number;
    status?: 'Not Started' | 'In Progress' | 'Shipped';
}

export const TopBar: React.FC<TopBarProps> = ({
    projectName = "KodNest Premium Build System",
    stepCurrent = 1,
    stepTotal = 5,
    status = "In Progress"
}) => {
    return (
        <header className="top-bar">
            <div className="top-bar__left">
                <span className="project-name">{projectName}</span>
            </div>

            <div className="top-bar__center">
                <span className="step-indicator">
                    Step {stepCurrent} / {stepTotal}
                </span>
            </div>

            <div className="top-bar__right">
                <div className="status-badge">
                    <span className={`status-dot status-dot--${status.toLowerCase().replace(' ', '-')}`}></span>
                    {status}
                </div>
            </div>
        </header>
    );
};
