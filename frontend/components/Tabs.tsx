"use client";
import { useState } from "react";

export default function Tabs() {
    const [selectedTab, setSelectedTab] = useState("overview");
    const tabClasses = "text-text-muted py-3 hover:text-text cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text border-b-2 border-transparent -mb-px";
    const selectedTabClasses = "text-text py-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text border-b-2 border-accent -mb-px";
    return (
        <div>
            <div className="flex gap-6 border-b border-border">
                <button type="button" className={selectedTab === "overview" ? selectedTabClasses : tabClasses} onClick={() => setSelectedTab("overview")}>Overview</button>
                <button type="button" className={selectedTab === "reviews" ? selectedTabClasses : tabClasses} onClick={() => setSelectedTab("reviews")}>Reviews</button>
                <button type="button" className={selectedTab === "stats" ? selectedTabClasses : tabClasses} onClick={() => setSelectedTab("stats")}>Stats</button>
            </div>
            <p>Selected: {selectedTab}</p>
        </div>
    );
}