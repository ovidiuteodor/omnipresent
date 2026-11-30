import Card from "@/components/Card";

type PanelProps = {
    title: string;
    children: React.ReactNode;
    className?: string;
};

export default function Panel({ title, children, className = "" }: PanelProps) {
    return (
        <Card className={className}>
            <h2 className="text-xl font-semibold">{title}</h2>
            {children}
        </Card>
    );
}

