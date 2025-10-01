import Link from "next/link";

export default function NotFound() {
    return (
        <div className="fixed inset-0 z-50 bg-background flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md space-y-6 text-center">
                <div className="space-y-3">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
                        404
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Page Not Found
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Sorry, we couldn't find the page you're looking for.
                    </p>
                </div>
                <Link
                    href="/"
                    className="inline-flex h-10 items-center rounded-md bg-primary text-primary-foreground shadow px-8 text-sm font-medium transition-colors hover:bg-primary/90"
                    prefetch={false}>
                    Return Home
                </Link>
            </div>
        </div>
    );
}
