import Button from "@/components/Button";
import Card from "@/components/Card";

export default function GamePage() {
    return (
        <main className="max-w-5xl mx-auto p-6">
            <section className="flex gap-8">
                <div className="w-44 aspect-3/4 shrink-0 bg-surface-2 border border-border rounded-card"></div>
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
            <div className="grid grid-cols-2 gap-6 mt-8">
                <Card className="col-span-2">
                    <h2 className="text-xl font-semibold">
                        About
                    </h2>
                    <p>
                        Signalis is a classic survival horror game developed by rose-engine, set in a dystopian,
                        retro-futuristic
                        world heavily inspired by Cold War aesthetics, cosmic horror, and anime. Players control Elster, a
                        technician Replika searching a desolate subterranean facility for her lost human partner and her own
                        fragmented memories, blending nostalgic PS1-era visuals, scarce resource management, and intricate
                        puzzles with a haunting, surrealist story.
                    </p>
                </Card>
                <Card>
                    <h2 className="text-xl font-semibold">
                        Information
                    </h2>
                    <dl className="grid grid-cols-[140px_1fr] gap-x-4 gap-y-2">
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
                </Card>
            </div>
        </main>
    );
}