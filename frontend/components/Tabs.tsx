"use client";

type TabsProps = {
    selectedTab: string;
    onTabChange: (tab: string) => void;
};

export default function Tabs({ selectedTab, onTabChange }: TabsProps) {
    const tabClasses = "text-text-muted py-3 hover:text-text cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text border-b-2 border-transparent -mb-px whitespace-nowrap";
    const selectedTabClasses = "text-text py-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text border-b-2 border-accent -mb-px whitespace-nowrap";
    return (
        <div className="flex gap-6 border-b border-border overflow-x-auto overflow-y-hidden scrollbar-none">
            <button type="button" className={selectedTab === "overview" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("overview")}>Overview</button>
            <button type="button" className={selectedTab === "reviews" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("reviews")}>Reviews</button>
            <button type="button" className={selectedTab === "community" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("community")}>Community Hub</button>
            <button type="button" className={selectedTab === "discussions" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("discussions")}>Discussions</button>
            <button type="button" className={selectedTab === "stats" ? selectedTabClasses : tabClasses} onClick={() => onTabChange("stats")}>Stats</button>
        </div>
    );
}