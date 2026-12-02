"use client";
import Button from "@/components/Button";
import Panel from "@/components/Panel";
import Tabs from "@/components/Tabs";
import { useState } from "react";

const tags = [
    { name: "Survival Horror", percent: 100 },
    { name: "Psychological Horror", percent: 91 },
    { name: "Female Protagonist", percent: 90 },
    { name: "Sci-fi", percent: 82 },
    { name: "Atmospheric", percent: 79 }
];

const criteria = [
    { name: "Gameplay", score: 7.8 },
    { name: "Presentation", score: 9.2 },
    { name: "Story", score: 9.0 },
    { name: "Atmosphere", score: 9.6 }
];

export default function GamePage() {
    const [selectedTab, setSelectedTab] = useState("overview");
    return (
        <main className="max-w-5xl mx-auto p-4 md:p-6 w-full">
            <section className="flex flex-col gap-6 md:flex-row md:gap-8">
                <div className="w-32 md:w-44 aspect-3/4 shrink-0 bg-surface-2 border border-border rounded-card"></div>
                <div className="flex flex-col gap-3">
                    <h1 className="text-3xl font-bold">Signalis</h1>
                    <p className="text-text-muted">2022 · rose-engine · PC, PlayStation, Xbox, Switch</p>
                    <p><strong className="text-3xl font-bold mr-2">8.7</strong>Excellent · 1,240 ratings</p>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Button>Rate</Button>
                        <Button variant="secondary">♡ Favorite</Button>
                        <Button variant="secondary">Add to list</Button>
                        <Button variant="secondary">Write review</Button>
                    </div>
                </div>
            </section>
            <Tabs selectedTab={selectedTab} onTabChange={setSelectedTab} />
            {selectedTab === "overview" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <Panel title="About" className="md:col-span-2">
                        <p>
                            Signalis is a classic survival horror game developed by rose-engine, set in a dystopian,
                            retro-futuristic world heavily inspired by Cold War aesthetics, cosmic horror, and anime. Players control Elster, a
                            technician Replika searching a desolate subterranean facility for her lost human partner and her own
                            fragmented memories, blending nostalgic PS1-era visuals, scarce resource management, and intricate
                            puzzles with a haunting, surrealist story.
                        </p>
                    </Panel>
                    <Panel title="Information">
                        <dl className="grid grid-cols-[112px_1fr] md:grid-cols-[140px_1fr] gap-x-4 gap-y-2">
                            <dt className="text-text-muted">Release date</dt>
                            <dd>October 27, 2022</dd>
                            <dt className="text-text-muted">Developer</dt>
                            <dd>rose-engine</dd>
                            <dt className="text-text-muted">Publisher</dt>
                            <dd>Humble Games</dd>
                            <dt className="text-text-muted">Genres</dt>
                            <dd>Survival horror, action-adventure, psychological horror</dd>
                            <dt className="text-text-muted">Game modes</dt>
                            <dd>Single-player</dd>
                        </dl>
                    </Panel>
                    <Panel title="Tags">
                        <ul className="flex flex-wrap gap-2">
                            {tags.map((tag) => <li key={tag.name} className="bg-surface-2 border border-border rounded-full px-3 py-1 text-sm">{tag.name}<span className="text-text-muted"> {tag.percent}%</span></li>)}
                        </ul>
                    </Panel>
                    <Panel title="Criteria">
                        <ul>
                            {criteria.map((criterion) => <li key={criterion.name} className="flex justify-between py-2 border-b border-border">{criterion.name}<span className="font-semibold"> {criterion.score.toFixed(1)}</span></li>)}
                        </ul>
                    </Panel>
                </div>
            )}
            {selectedTab === "reviews" && (
                <Panel title="Reviews" className="mt-8">
                    <p>Coming soon</p>
                </Panel>
            )}
            {selectedTab === "community" && (
                <Panel title="Community Hub" className="mt-8">
                    <p>Coming soon</p>
                </Panel>
            )}
            {selectedTab === "discussions" && (
                <Panel title="Discussions" className="mt-8">
                    <p>Coming soon</p>
                </Panel>
            )}
            {selectedTab === "stats" && (
                <Panel title="Stats" className="mt-8">
                    <p>Coming soon</p>
                </Panel>
            )}
        </main>
    );
}