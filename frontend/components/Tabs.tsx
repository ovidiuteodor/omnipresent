"use client";

type TabsProps = {
    selectedTab: string;
    onTabChange: (tab: string) => void;
};

export default function Tabs({ selectedTab, onTabChange }: TabsProps) {
    const tabClasses = "text-text-muted py-3 hover:text-text cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text border-b-2 border-transparent -mb-px";
    const selectedTabClasses = "text-text py-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text border-b-2 border-accent -mb-px";
    return (
        <div className="flex gap-6 border-b border-border">
            <button type="button" className={selectedTab === "overview" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("overview")}>Overview</button>
            <button type="button" className={selectedTab === "reviews" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("reviews")}>Reviews</button>
            <button type="button" className={selectedTab === "community" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("community")}>Community Hub</button>
            <button type="button" className={selectedTab === "discussions" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("discussions")}>Discussions</button>
            <button type="button" className={selectedTab === "stats" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("stats")}>Stats</button>
        </div>
    );
}   