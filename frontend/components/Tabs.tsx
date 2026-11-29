"use client";
import { useState } from "react";

export default function Tabs() {
    const [selectedTab, setSelectedTab] = useState("overview");
    const classes = "text-text-muted py-3 hover:text-text cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text";
    return (
        <div>
            <div className="flex gap-6 border-b border-border">
                <button type="button" className={classes} onClick={() => setSelectedTab("overview")}>Overview</button>
                <button type="button" className={classes} onClick={() => setSelectedTab("reviews")}>Reviews</button>
                <button type="button" className={classes} onClick={() => setSelectedTab("stats")}>Stats</button>
            </div>
            <p>Selected: {selectedTab}</p>
        </div>
    );
}