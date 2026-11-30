import Button from "@/components/Button";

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
        </main>
    );
}