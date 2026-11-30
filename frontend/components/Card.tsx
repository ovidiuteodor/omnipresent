type CardProps = {
    children: React.ReactNode;
    className?: string;
};

export default function Card({ children, className="" }: CardProps) {
    const classes = `bg-surface border-border border rounded-card p-6 ${className} flex flex-col gap-4`;
    return (
        <div className={classes}>
            {children}
        </div>
    );
}